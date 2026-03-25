const express = require('express');
const Todo = require('../db/models/todoSchema');

const router = express.Router();

router.post('/createtodo', async (req, res) => {
  try {
    const todos = await Todo.create(req.body);
    res.status(201).json({ message: 'Todo Added', todos });
  } catch (e) {
    res.status(500).json({ message: e });
  }
});

router.get('/todolist', async (req, res) => {
  try {
    const { status } = req.query;

    let query = {};

    if (status === 'true') {
      query.status = true;
    } else if (status === 'false') {
      query.status = false;
    }

    const todos = await Todo.find(query);
    const totalActive = await Todo.countDocuments({ status: false });
    const totalCompleted = await Todo.countDocuments({ status: true });
    res.status(200).json({ todos, totalActive, totalCompleted });
  } catch (e) {
    res.status(500).json({ message: e });
  }
});
router.patch('/updatetodo/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    console.log(updateData, 'updateddata');
    const todos = await Todo.findOneAndUpdate(
      { _id: id },
      {
        $set: {
          status: updateData.status,
          title: updateData.title,
        },
      }
    );
    res.status(200).json({ message: 'Status Updated successfully', todos });
  } catch (e) {
    res.status(500).json({ message: e });
  }
});

router.delete('/deleteTodo/clearAll', async (req, res) => {
  try {
    const { status } = req.query;
    console.log(req);
    const todo = await Todo.deleteMany({ status: status === 'true' });
    res.status(200).json({ message: 'Cleared Alll Completed Todos' });
  } catch (e) {
    res.status(500).json({ message: e });
  }
});
router.delete('/deleteTodo/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const todo = await Todo.deleteOne({ _id: id });
    res.status(200).json({ message: 'Deleted successfully', todo });
  } catch (e) {
    res.status(500).json({ message: e });
  }
});

module.exports = router;
