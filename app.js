const http = require("http")
const express = require('express');
const mongoose = require('mongoose');
// const bodyParser = require('body-parser');
// const cors = require('cors');
const userRoutes = require('./routes/user');

const app = express();

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

// Middleware
app.use(express.json());
app.use(express.urlencoded());
// app.use(cors());
// app.use(bodyParser.json());

// Routes
app.use('/', userRoutes);

// MongoDB Connection
mongoose .connect("mongodb://127.0.0.1:27017/new")
  .then(() => {
    console.log("connected to the database of mongoose");
    app.listen(3000, () => {
      console.log("server is running on port 3000");
    });
  })

  .catch(() => {
    console.log("connection error !!");
  });

