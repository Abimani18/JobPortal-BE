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
    jobTitle: { type: String, required: true },
    jobType: { type: String, required: true },
    description: { type: String },
    termsAccepted: { type: Boolean, required: true },
    resume: { type: String }, 
  },
  { timestamps: true }
);

module.exports = mongoose.model("JobApplication", JobApplySchema);
