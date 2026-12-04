const mongoose=require('mongoose');

const TodoSchema=new mongoose.Schema({
    userId:{
        type:String,
        required:true
    },
    task:{
        type:String,
        required:true
    }
});

module.exports=mongoose.model("todo",TodoSchema);