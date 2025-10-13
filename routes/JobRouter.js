const express = require("express");
const JobController = require("../controller/JobController");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Ensure uploads/resumes folder exists
const uploadPath = path.join(__dirname, "..", "uploads", "resumes");
if (!fs.existsSync(uploadPath)) {
  fs.mkdirSync(uploadPath, { recursive: true });
}

// Multer storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadPath); // safe folder path
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  },
});

const upload = multer({ storage });

const JobRouter = express.Router();

// Job Application Routes
// Corrected spelling and param usage
JobRouter.get("/applied-jobs/:id", JobController.getUserAppliedJobs);
JobRouter.get("/applications", JobController.getAllApplications);
JobRouter.get("/applications/:id", JobController.getApplicationById);
JobRouter.get("/applications/job/:jobId", JobController.getApplicationByJobId);
JobRouter.post("/:jobId/apply", upload.single("resume"), JobController.applyJob);
JobRouter.put("/applications/:id", JobController.updateApplicationById);
JobRouter.delete("/applications/:id", JobController.deleteApplicationById);

// Job CRUD Routes
JobRouter.post("/create", JobController.create);
JobRouter.get("/allJobs", JobController.allJobs);
JobRouter.get("/:id", JobController.getJobById);
JobRouter.put("/:id", JobController.updateJobById);
JobRouter.delete("/:id", JobController.deleteJobById);



module.exports = JobRouter;
