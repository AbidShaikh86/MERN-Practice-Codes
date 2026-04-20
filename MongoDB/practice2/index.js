const express = require('express')
const dotenv = require('dotenv')
const DBConnection = require('./DBConnection')
const taskSchema = require('./model/taskModel')
const { getAllTasks, getTaskById, addNewTask, updateTaskById, deleteTaskById } = require('./controllers/task-controller')

const app = express()

dotenv.config()

app.use(express.json())

DBConnection();

app.get('/',(req, res)=>{
    res.status(200)
})

app.get("/task",getAllTasks)

app.get("/task/:id",getTaskById)

app.post("/task",addNewTask)

app.put("/task/:id",updateTaskById)

app.delete("/task/:id",deleteTaskById)

const PORT = 3000;

app.listen(PORT,()=>{
    console.log(`Server is Running on http://localhost:${PORT}`);
    
})
//5JnAuhPrLCeuzSzo