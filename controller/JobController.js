const Job = require("../model/JobModel");
const JobApplication = require("../model/JobApplyModel");
const JobApplyModel = require("../model/JobApplyModel");

const JobController = {
  // Create Job
  create: async (req, res) => {
    try {
      const { image, name, title,skills, jobtype, salary,qualificatuion,experience, country, city,  vacancy, desc, responsibilities, deadline } = req.body;

      if (!image || !name || !title || !skills || !jobtype || !salary || !country || !city || !vacancy || !desc || !responsibilities ||!deadline) {
        return res.status(400).json({ success: false, message: "Missing required fields" });
      }

      const newJob = new Job({ image, name, title, skills, jobtype, salary,qualificatuion,experience, country, city, vacancy, desc,responsibilities, deadline });
      await newJob.save();

      res.status(201).json({  message: "Job created successfully", newJob });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get all jobs
  allJobs: async (req, res) => {
    try {
      const jobs = await Job.find();
      res.status(200).json({ message: "all jobs", jobs });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get job by ID
  getJobById: async (req, res) => {
    try {
      const { id } = req.params;
      const job = await Job.findById(id);

      if (!job) return res.status(404).json({ success: false, message: "Job not found" });

      res.status(200).json({  message:"job", job });
    } catch (error) {
      res.status(500).json({  message: error.message });
    }
  },

  // Update job
  updateJobById: async (req, res) => {
    try {
      const { id } = req.params;
      const updatedJob = await Job.findById(id);

      if (!updatedJob) return res.status(404).json({ success: false, message: "Job not found" });

      Object.assign(updatedJob, req.body);
      await updatedJob.save();

      res.status(200).json({  message: "Job updated successfully", updatedJob });
    } catch (error) {
      res.status(500).json({  message: error.message });
    }
  },

  // Delete job
  deleteJobById: async (req, res) => {
    try {
      const { id } = req.params;
      const deletedJob = await Job.findByIdAndDelete(id);

      if (!deletedJob) return res.status(404).json({ success: false, message: "Job not found" });

      res.status(200).json({  message: "Job deleted successfully", deletedJob });
    } catch (error) {
      res.status(500).json({  message: error.message });
    }
  },

  // Apply Job
  applyJob: async (req, res) => {
  try {
    const { jobId } = req.params;  // get job id from URL
    const { name, email, phone,whatsapp,city,education,experience,expectedSalary,joining, jobTitle, jobType, description, termsAccepted } = req.body;
     const existingApplication = await JobApplication.findOne({ email, job: jobId });
    if (existingApplication) {
      return res.status(400).json({ message: "You have already applied for this job." });
    }
    // Check job exists
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ message: "Job not found" });

    // handle file upload
    let resumePath = null;
    if (req.file) {
      resumePath = req.file.path;
    }

    // create application
    const application = new JobApplication({
      job: jobId,
      name,
      email,
      phone,
      whatsapp,
      city,
      education,
      experience,
      expectedSalary,
      joining,
      jobTitle,
      jobType,
      description,
      termsAccepted,
      resume: resumePath,
    });

    await application.save();

    res.status(201).json({
      message: "Job application submitted successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
},

  // Get all applications
  getAllApplications: async (req, res) => {
    try {
      const applications = await JobApplication.find().sort({ createdAt: -1 });
      res.status(200).json({ message:"all applications", applications });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  // Get one application
  getApplicationById: async (req, res) => {
    try {
      const application = await JobApplication.findById(req.params.id);

      if (!application) return res.status(404).json({ success: false, message: "Application not found" });

      res.status(200).json({ message:"application", application });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

    // Get Application by job id
getApplicationByJobId: async (req, res) => {
  try {
    const { jobId } = req.params;

    const applications = await JobApplyModel.find({job: jobId });

    if (!applications || applications.length === 0) {
      return res.status(404).json({ message: "No applications found for this job" });
    }

    res.status(200).json({ message: "applications", applications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
},
updateApplicationById:async(req,res)=>{
  try {
    const {name,email,phone} = req.body;
    if(!name || !email || !phone){
      return res.status(400).json({message:"missing required feilds"})
    }
    const applicationId = req.params.id;
    const updatedApplication = await JobApplyModel.findByIdAndUpdate(applicationId);
    if(!updatedApplication){
      return res.status(404).json({message:"application not found"})
    }
    updatedApplication.name = name;
    updatedApplication.email = email;
    updatedApplication.phone = phone;
    await updatedApplication.save();
    res.status(200).json({message:"application updated successfully",updatedApplication})
  } catch (error) {
    res.status(500).json({message:error.message})
  }
},
deleteApplicationById:async(req,res)=>{
  try {
    const applicationId = req.params.id;
    const deletedApplication = await JobApplyModel.findByIdAndDelete(applicationId);
    if(!deletedApplication){
      return res.status(404).json({message:"application not found"})
    }
    res.status(200).json({message:"application deleted successfully",deletedApplication})
  } catch (error) {
    console.log(error.message);
  }
},
// Get all jobs applied by a user
getUserAppliedJobs: async (req, res) => {
  try {
    const userId = req.params.id; // read from route parameter
    if (!userId) return res.status(400).json({ message: "userId is required" });

    // Find all applications for this user and populate the job details
    const applications = await JobApplication
      .find(userId)
      // fetch job details

    if (!applications.length) {
      return res.status(404).json({ message: "No applied jobs found for this user" });
    }

    res.status(200).json({
      message: "User applied jobs",
      appliedJobs: applications,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
}


};

module.exports = JobController;
