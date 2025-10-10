// const Profile = require("../model/ProfileModel");
// const fs = require("fs");
// const path = require("path");

// const quickLinks = [
//   "CareerPreferences","Education","KeySkills","Languages","Internships",
//   "Projects","ProfileSummary","Accomplishments","CompetitiveExams",
//   "Employment","AcademicAchievements","Resume"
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

//     // Ensure all sections exist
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

//     const { name, role, company, location, gender, dob, phone, email, sections, photo } = req.body;

//     if (name !== undefined) profile.name = name;
//     if (role !== undefined) profile.role = role;
//     if (company !== undefined) profile.company = company;
//     if (location !== undefined) profile.location = location;
//     if (gender !== undefined) profile.gender = gender;
//     if (dob !== undefined) profile.dob = dob;
//     if (phone !== undefined) profile.phone = phone;
//     if (email !== undefined) profile.email = email;
//     if (photo !== undefined) profile.photo = photo;

//     // Merge sections instead of replacing
//     profile.sections = { ...profile.sections, ...ensureSections(sections) };

//     await profile.save();
//     res.json(profile);
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Server Error" });
//   }
// };

// // ---------- Upload Photo ----------
// const uploadPhoto = async (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ error: "No file uploaded" });

//     let profile = await Profile.findOne({ userId: req.user.id });
//     if (!profile) profile = new Profile({ userId: req.user.id });

//     profile.photo = `/uploads/photo/${req.file.filename}`;
//     await profile.save();

//     res.json({ photo: profile.photo });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ error: "Upload failed" });
//   }
// };

// module.exports = {
//   getProfile,
//   saveProfile,
//   uploadPhoto,
// };


const Profile = require("../model/ProfileModel");
const fs = require("fs");
const path = require("path");

const quickLinks = [
  "CareerPreferences", "Education", "KeySkills", "Languages", "Internships",
  "Projects", "ProfileSummary", "Accomplishments", "CompetitiveExams",
  "Employment", "AcademicAchievements",
];

// Ensure every section key exists
const ensureSections = (sections = {}) => {
  quickLinks.forEach((sec) => {
    if (!sections[sec]) sections[sec] = [];
  });
  return sections;
};

// ---------- GET PROFILE ----------
const getProfile = async (req, res) => {
  try {
    let profile = await Profile.findOne({ userId: req.user.id });

    if (!profile) {
      profile = new Profile({
        userId: req.user.id,
        name: "New User",
        role: "Not set",
        sections: {},
      });
      await profile.save();
    }

    profile.sections = ensureSections(profile.sections);
    await profile.save();

    res.status(200).json(profile);
  } catch (err) {
    console.error("❌ getProfile error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// ---------- SAVE / UPDATE PROFILE ----------
const saveProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      name, role, company, location, gender, dob,
      phone, email, sections, photo
    } = req.body;

    let profile = await Profile.findOne({ userId });
    if (!profile) profile = new Profile({ userId });

    // Update top-level fields
    Object.assign(profile, {
      name, role, company, location, gender, dob, phone, email,
    });

    if (photo) profile.photo = photo;

    // Merge existing + new sections
    if (sections && typeof sections === "object") {
      const mergedSections = { ...ensureSections(profile.sections) };
      for (const key in sections) {
        mergedSections[key] = sections[key]; // replace only provided sections
      }
      profile.sections = mergedSections;
    } else {
      profile.sections = ensureSections(profile.sections);
    }

    await profile.save();
    res.status(200).json(profile);
  } catch (err) {
    console.error("❌ saveProfile error:", err);
    res.status(500).json({ error: "Failed to save profile" });
  }
};

// ---------- UPLOAD PHOTO ----------
const uploadPhoto = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    let profile = await Profile.findOne({ userId: req.user.id });
    if (!profile) profile = new Profile({ userId: req.user.id });

    profile.photo = `/uploads/photo/${req.file.filename}`;
    await profile.save();

    res.json({ photo: profile.photo });
  } catch (err) {
    console.error("❌ uploadPhoto error:", err);
    res.status(500).json({ error: "Upload failed" });
  }
};

module.exports = {
  getProfile,
  saveProfile,
  uploadPhoto,
};

