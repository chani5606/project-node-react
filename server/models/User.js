const mongoose = require ("mongoose")

const  userSchema = new mongoose.Schema({


    firstName:{
        type:String,
        required:true,
    },
    lastName:{
        type:String,
        required:true,
    },
    phone:{
        type:String,
    },
    email:{
        type:String,
        required:true,

    },
    userName:{
        type:String,
        trim:true,
        unique:true,
        require:true,
    },
    password:{
        type:String,
   require: true,
    },
    standing:{
        type:String,
        enum:['User','Admin'],
        default:"User"
    }
},{timestamps:true})

module.exports = mongoose.model("User",userSchema)