const taskModel = require('../model/taskModel')
const { taskSchema } = require('../model/taskModel')

exports.getAllTasks = async (req, res) => {
    const task = await taskModel.find();
    if(!task){
        res.status(404).json({
            success: false,
            message: "Tasks Not Found"
        })
    }

    // res.status(200).json({
    //     success: true,
    //     data: task
    // })
    res.json(task)

}

exports.getTaskById = async (req, res) => {
    const { id } = req.params
    const task = await taskModel.find({sr_no: id})

    if(!task){
        res.status(404).json({
            success: false,
            message: "Task Not Found"
        })
    }

    // res.status(200).json({
    //     success: true,
    //     data: task
    // })
    res.json(task)
}

exports.addNewTask = async (req, res) => {
    const { data } = req.body;
    if(!data || Object.keys(data).length === 0){
        return res.status(304).json({
            success: false,
            message: "Task Not Added"
        })
    }

    const newTask = await taskModel.create(data);
    res.status(201).json({
        success: true,
        message: "Task Added",
        data: newTask
    })
}

exports.updateTaskById = async (req, res) => {
    const { id } = req.params;
    const { data } = req.body;

    if(!data || Object.keys(data).length === 0){
        res.status(204).json({
            success: false,
            message: "Provide Task for update"
        })
    }

    await taskModel.updateOne({sr_no: id},{title: data.title, completed: data.completed})

    res.status(202).json({
        success: true,
        message: "Task is updated!!"
    })
}

exports.deleteTaskById = async (req, res) => {
    const { id } = req.params;
    const task = taskModel.find({sr_no: id})

    if(!task){
        res.status(404).json({
            success: false,
            message: "Task not Found"
        })
    }

    await taskModel.findOneAndDelete({sr_no: id})
    res.status(202).json({
        success: true,
        message: "Task id Deleted"
    })
}