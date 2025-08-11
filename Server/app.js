const bodyParser = require('body-parser');
const cors = require('cors');
const express = require('express');
const nodemon = require('nodemon');
const app=express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

const students = require("./Routes/Students.js");

app.use("/students",students);

module.exports = app;