// const Profile = require("../model/ProfileModel");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");

// // ---------- Quick Links / Sections ----------
// const quickLinks = [
//   "CareerPreferences", "Education", "KeySkills", "Languages", "Internships",
//   "Projects", "ProfileSummary", "Accomplishments", "CompetitiveExams",
//   "Employment", "AcademicAchievements", "Resume"
// ];

// // ---------- Helper: Ensure sections exist ----------
// const ensureSections = (sections) => {
//   sections = sections || {};
//   quickLinks.forEach(sec => {
//     if (!sections[sec]) sections[sec] = [];
//   });
//   return sections;
// };

// // ---------- Get Profile ----------
// const getProfile = async (req, res) => {
//   try {
//     let profile = await Profile.findOne({ userId: req.user.id });
//     if (!profile) {
//       profile = new Profile({ userId: req.user.id, sections: {} });
//       await profile.save();
//     }

//     profile.sections = ensureSections(profile.sections);
//     res.json(profile);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server Error" });
//   }
// };

// // ---------- Save Profile ----------
// const saveProfile = async (req, res) => {
//   try {
//     let profile = await Profile.findOne({ userId: req.user.id });
//     if (!profile) profile = new Profile({ userId: req.user.id });

//     const { name, role, company, location, gender, dob, phone, email, sections, photo, resume } = req.body;

//     if (name !== undefined) profile.name = name;
//     if (role !== undefined) profile.role = role;
//     if (company !== undefined) profile.company = company;
//     if (location !== undefined) profile.location = location;
//     if (gender !== undefined) profile.gender = gender;
//     if (dob !== undefined) profile.dob = dob;
//     if (phone !== undefined) profile.phone = phone;
//     if (email !== undefined) profile.email = email;
//     if (photo !== undefined) profile.photo = photo;

//     // Merge sections safely
//     profile.sections = { ...profile.sections, ...ensureSections(sections) };

//     // Merge resume object (if provided)
//     if (resume && typeof resume === "object") {
//       profile.resume = { ...profile.resume, ...resume };
//     }

//     await profile.save();
//     res.json(profile);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server Error" });
//   }
// };

// // ---------- Multer Storage for Photo ----------
// const photoStorage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     const dir = "uploads/photo";
//     if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
//     cb(null, dir);
//   },
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
// });

// const uploadPhoto = multer({ storage: photoStorage });

// // ---------- Upload Photo ----------
// const uploadProfilePhoto = async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//     let profile = await Profile.findOne({ userId: req.user.id });
//     if (!profile) profile = new Profile({ userId: req.user.id });

//     profile.photo = `/uploads/photo/${req.file.filename}`;
//     await profile.save();

//     res.json({ photo: profile.photo });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Photo upload failed" });
//   }
// };

// // ---------- Multer Storage for Resume ----------
// const resumeStorage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     const dir = "uploads/resumes";
//     if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
//     cb(null, dir);
//   },
//   filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
// });

// const uploadResume = multer({ storage: resumeStorage });

// // ---------- Upload Resume ----------
// const uploadProfileResume = async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//     let profile = await Profile.findOne({ userId: req.user.id });
//     if (!profile) profile = new Profile({ userId: req.user.id });

//     // Delete old resume if it exists
//     if (profile.resume?.path) {
//       const oldPath = path.join(process.cwd(), profile.resume.path.replace(/^\//, ""));
//       if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
//     }

//     profile.resume = {
//       name: req.file.originalname,
//       path: `/uploads/resumes/${req.file.filename}`,
//       uploadedOn: new Date().toLocaleDateString("en-IN", {
//         day: "2-digit",
//         month: "short",
//         year: "numeric",
//       }),
//     };

//     await profile.save();
//     res.json({ resume: profile.resume });
//   } catch (err) {
//     console.error("Upload resume error:", err);
//     res.status(500).json({ error: "Resume upload failed" });
//   }
// };

// // ---------- Delete Resume ----------
// const deleteResume = async (req, res) => {
//   try {
//     const profile = await Profile.findOne({ userId: req.user.id });
//     if (!profile || !profile.resume?.path) {
//       return res.status(404).json({ message: "Resume not found" });
//     }

//     const filePath = path.join(process.cwd(), profile.resume.path.replace(/^\//, ""));
//     console.log("Deleting resume:", filePath);

//     if (fs.existsSync(filePath)) {
//       try {
//         fs.unlinkSync(filePath);
//       } catch (err) {
//         console.warn("File delete error:", err.message);
//       }
//     }

//     profile.resume = {};
//     await profile.save();

//     res.json({ message: "Resume deleted successfully" });
//   } catch (err) {
//     console.error("Delete resume error:", err);
//     res.status(500).json({ message: "Failed to delete resume" });
//   }
// };

// module.exports = {
//   getProfile,
//   saveProfile,
//   uploadPhoto,
//   uploadProfilePhoto,
//   uploadResume,
//   uploadProfileResume,
//   deleteResume
// };


const Profile = require("../model/ProfileModel");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// ---------- Sections ----------
const quickLinks = [
  "CareerPreferences","Education","KeySkills","Languages","Internships",
  "Projects","ProfileSummary","Accomplishments","CompetitiveExams",
  "Employment","AcademicAchievements","Resume"
];

const ensureSections = (sections) => {
  sections = sections || {};
  quickLinks.forEach(sec => { if (!sections[sec]) sections[sec] = []; });
  return sections;
};

// ---------- Get Profile ----------
const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) {
      profile = new Profile({ userId: req.user.id, sections: {} });
      profile.sections = ensureSections(profile.sections);
      await profile.save();
    } else {
      profile.sections = ensureSections(profile.sections);
    }
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

// ---------- Save Profile ----------
const saveProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) profile = new Profile({ userId: req.user.id, sections: {} });

    const { name, role, company, location, gender, dob, phone, email, sections, photo, resume } = req.body;

    if (name !== undefined) profile.name = name;
    if (role !== undefined) profile.role = role;
    if (company !== undefined) profile.company = company;
    if (location !== undefined) profile.location = location;
    if (gender !== undefined) profile.gender = gender;
    if (dob !== undefined) profile.dob = dob;
    if (phone !== undefined) profile.phone = phone;
    if (email !== undefined) profile.email = email;

    if (photo && typeof photo === "object") profile.photo = { 
      ...profile.photo, 
      ...photo, 
      url: photo.path ? `${req.protocol}://${req.get("host")}${photo.path}` : photo.url 
    };
    if (resume && typeof resume === "object") profile.resume = { ...profile.resume, ...resume };

    if (sections) profile.sections = { ...profile.sections, ...ensureSections(sections) };

    await profile.save();
    res.json(profile);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server Error" });
  }
};

// ---------- Multer Storage ----------
const photoStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/photo";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const uploadPhoto = multer({ storage: photoStorage });

const resumeStorage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploads/resumes";
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
    cb(null, dir);
  },
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const uploadResume = multer({ storage: resumeStorage });

// ---------- Upload Photo ----------
const uploadProfilePhoto = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) profile = new Profile({ userId: req.user.id, sections: {} });

    // Delete old file if exists
    if (profile.photo?.path) {
      const oldPath = path.join(process.cwd(), profile.photo.path.replace(/^\//, ""));
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    profile.photo = {
      name: req.file.originalname,
      path: `/uploads/photo/${req.file.filename}`,
      url: `${req.protocol}://${req.get("host")}/uploads/photo/${req.file.filename}`,
      uploadedOn: new Date()
    };

    await profile.save();
    res.json({ photo: profile.photo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Photo upload failed" });
  }
};

// ---------- Delete Photo ----------
const deleteProfilePhoto = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.id });
    if (!profile?.photo?.path) return res.status(404).json({ message: "Photo not found" });

    const filePath = path.join(process.cwd(), profile.photo.path.replace(/^\//, ""));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    profile.photo = undefined;
    await profile.save();
    res.json({ message: "Profile photo deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete photo" });
  }
};

// ---------- Upload Resume ----------
const uploadProfileResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) profile = new Profile({ userId: req.user.id, sections: {} });

    // Delete old resume if exists
    if (profile.resume?.path) {
      const oldPath = path.join(process.cwd(), profile.resume.path.replace(/^\//, ""));
      if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
    }

    profile.resume = {
      name: req.file.originalname,
      path: `/uploads/resumes/${req.file.filename}`,
      url: `${req.protocol}://${req.get("host")}/uploads/resumes/${req.file.filename}`,
      uploadedOn: new Date()
    };

    await profile.save();
    res.json({ resume: profile.resume });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Resume upload failed" });
  }
};

// ---------- Delete Resume ----------
const deleteResume = async (req, res) => {
  try {
    const profile = await Profile.findOne({ userId: req.user.id });
    if (!profile?.resume?.path) return res.status(404).json({ message: "Resume not found" });

    const filePath = path.join(process.cwd(), profile.resume.path.replace(/^\//, ""));
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    profile.resume = undefined;
    await profile.save();
    res.json({ message: "Resume deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to delete resume" });
  }
};

module.exports = {
  getProfile,
  saveProfile,
  uploadPhoto,
  uploadProfilePhoto,
  deleteProfilePhoto,
  uploadResume,
  uploadProfileResume,
  deleteResume
};
