const mongoose = require("mongoose");

const UserSchema = mongoose.Schema({
    email:{
        type:String,
        require:true
    },
    name:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },
    role: { 
        type: String,
        enum: ["admin", "user"], default: "user" 
    }
}, { timestamps: true })

module.exports = mongoose.model("user",UserSchema,"users");