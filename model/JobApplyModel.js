const mongoose = require("mongoose");

const JobApplySchema = new mongoose.Schema(
  {
    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",  
      required: true,
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    whatsapp: { type: String, required: true },
    city: { type: String, required: true },
    education: { type: String, required: true },
    experience: { type: String, required: true },
    jobTitle: { type: String, required: true },
    jobType: { type: String, required: true },
    description: { type: String },
    expectedSalary: { type: String, required: true },
    joining:{type:String, required:true},
    termsAccepted: { type: Boolean, required: true },
    resume: { type: String }, 
  },
  { timestamps: true }
);

module.exports = mongoose.model("JobApplication", JobApplySchema);
