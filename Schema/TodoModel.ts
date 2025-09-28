import mongoose from "mongoose";


const categorySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    todos:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Todo'
    }]
})

const todoSchema = new mongoose.Schema({})


export const TodoModel = mongoose.model('Todo',todoSchema)