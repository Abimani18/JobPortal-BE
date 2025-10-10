

// const express = require("express");
// const router = express.Router();
// const profileController = require("../controller/ProfileController");
// const authMiddleware = require("../middleware/auth");
// const multer = require("multer");

// // ---------- Multer setup ----------
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     const dir = "uploads/photo";
//     if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
//     cb(null, dir);
//   },
//   filename: function (req, file, cb) {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, uniqueSuffix + "-" + file.originalname);
//   },
// });
// const upload = multer({ storage });

// // ---------- Routes ----------
// router.get("/", authMiddleware, profileController.getProfile);
// router.post("/", authMiddleware, profileController.saveProfile);
// router.post("/upload-photo", authMiddleware, upload.single("photo"), profileController.uploadPhoto);

// module.exports = router;

const express = require("express");
const router = express.Router();
const Profile = require("../model/ProfileModel");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const authMiddleware = require("../middleware/Auth"); // Ensure this exists and sets req.user.id

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/photo";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

const quickLinks = [
  "CareerPreferences", "Education", "KeySkills", "Languages", "Internships",
  "Projects", "ProfileSummary", "Accomplishments", "CompetitiveExams",
  "Employment", "AcademicAchievements"
];

const ensureSections = (sections = {}) => {
  quickLinks.forEach((sec) => {
    if (!sections[sec]) sections[sec] = [];
  });
  return sections;
};

// GET Profile
router.get("/", authMiddleware, async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) {
      profile = new Profile({ userId: req.user.id, sections: {} });
      await profile.save();
    }
    profile.sections = ensureSections(profile.sections);
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: "Error fetching profile", error: err.message });
  }
});

// SAVE/UPDATE Profile
router.post("/", authMiddleware, async (req, res) => {
  try {
    const data = req.body;
    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) {
      profile = new Profile({ ...data, userId: req.user.id });
    } else {
      // For correct photo field handling, only overwrite with defined string
      if (typeof data.photo === "string") profile.photo = data.photo;
      Object.assign(profile, data);
    }
    profile.sections = ensureSections(profile.sections);
    await profile.save();
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: "Error saving profile", error: err.message });
  }
});

// UPLOAD photo endpoint
router.post("/upload-photo", authMiddleware, upload.single("photo"), async (req, res) => {
  try {
    const photoPath = `/uploads/photo/${req.file.filename}`;
    const profile = await Profile.findOneAndUpdate(
      { userId: req.user.id },
      { photo: photoPath },
      { new: true }
    );
    res.json({ photo: photoPath });
  } catch (err) {
    res.status(500).json({ message: "Photo upload failed", error: err.message });
  }
});

module.exports = router;
