const mongoose=require('mongoose');

const noteSchema=new mongoose.Schema({
    user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },  
    text:{
        type:String,
        required:[true,"Text is required"]
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

module.exports=mongoose.model("Note",noteSchema);

