const mongoose = require('mongoose')

const Schema = mongoose.Schema;

const taskSchema = new Schema({
    sr_no: {
        type: Number,
        required: true
    },
    title: {
        type: String,
        required: true
    },completed: {
        type: Boolean,
        required: true
    }
},{timestamps: true})

module.exports = mongoose.model("Task",taskSchema)