const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type :String,
        required :true,
        trim:true
    },

    email:{
        type : String,
        required :true,
        unique:true,
        lowercase:true,
        trim : true
    },

    password:{
        type:String,
        required:true,
        minlength:8,
        select:false
    },

    bio:{
        type:String,
        maxLength:200,
        default:""
    },

    avatar:{
        type:String,
        default:""
    },

}, {timestamps:true});

const User = mongoose.model("User",userSchema);

module.exports = User