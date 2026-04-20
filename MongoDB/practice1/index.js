const express = require("express");
const dotenv = require("dotenv");
const DBConnection = require("./database")
const Task = require("./model/task-model")

const app = express();

dotenv.config();

DBConnection();

const PORT = 3000;

app.get("/",(req, res) => {
    res.status(200).send("<h1>Hello World!</h1>")
})

app.listen(PORT,() => {
    console.log(`Server is Running on http://localhost:${PORT}`);
});