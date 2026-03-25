const express = require('express');
require('./db');
const cors = require('cors');
const todoRoutes = require('./routes/todoRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use(todoRoutes);

app.listen(3000, () => {
  console.log('App is running on localhost:3000');
});
