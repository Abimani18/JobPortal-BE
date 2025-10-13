const mongoose = require("mongoose");

const JobSchema = mongoose.Schema({
    image:{
        type:String,
        require:true
    },
    name:{
      type:String,
      require:true
    },
    title:{
        type:String,
        require:true
    },
    skills:{
        type:String,
        require:true
    },
    jobtype:{
        type:String,
        enum: ["Full Time", "Part Time", "Remote", "WFH"], default: "Full Time" 
    },
    salary:{
        type:String,
        require:true
    },
    qualification:{
        type:String,
        default: "Bachelor Degree"
    },
    experience:{
        type:String,
        default:"fresher"
    },
    country:{
        type:String,
        require:true
    },
    city:{
        type:String,
        require:true
    },
    vacancy:{
        type:String,
        require:true
    },
    desc:{
        type:String,
        require:true
    },
    responsibilities:{
        type:String,
        require:true
    },
    deadline:{
        type:String,
        require:true
    }
}, { timestamps: true })

module.exports = mongoose.model("Job",JobSchema,"jobs");