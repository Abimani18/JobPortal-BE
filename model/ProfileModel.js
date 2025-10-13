
// const mongoose = require("mongoose");

// const ProfileSchema = new mongoose.Schema(
//   {
//     userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
//     name: { type: String, required: true },
//     role: { type: String, required: true },
//     company: { type: String },
//     location: { type: String },
//     gender: { type: String },
//     dob: { type: String },
//     phone: { type: String },
//     email: { type: String },
//     profileCompletion: { type: Number, default: 0 },

//     // 🧾 New Resume field
//     resume: {
//       name: { type: String },
//       path: { type: String }, // File path on server (e.g. "/uploads/resumes/file.pdf")
//       uploadedOn: { type: String }, // Formatted date
//     },

//    sections: {
//   CareerPreferences: { type: [{ title: String, value: String }], default: [] },
//   Education: { type: [{ title: String, value: String }], default: [] },
//   KeySkills: { type: [{ title: String, value: String }], default: [] },
//   Languages: { type: [{ title: String, value: String }], default: [] },
//   Internships: { type: [{ title: String, value: String }], default: [] },
//   Projects: { type: [{ title: String, value: String }], default: [] },
//   ProfileSummary: { type: [{ title: String, value: String }], default: [] },
//   Accomplishments: { type: [{ title: String, value: String }], default: [] },
//   CompetitiveExams: { type: [{ title: String, value: String }], default: [] },
//   Employment: { type: [{ title: String, value: String }], default: [] },
//   AcademicAchievements: { type: [{ title: String, value: String }], default: [] },
// }

//   },
//   { timestamps: true }
// );

// module.exports = mongoose.model("Profile", ProfileSchema);

const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    role: { type: String, required: true },
    company: { type: String },
    location: { type: String },
    gender: { type: String },
    dob: { type: String },
    phone: { type: String },
    email: { type: String },
    profileCompletion: { type: Number, default: 0 },

    // 🧾 Resume section
    resume: {
      name: { type: String },
      path: { type: String }, // e.g., "/uploads/resumes/file.pdf"
      uploadedOn: { type: String },
    },

    // 🖼️ Profile Picture section
    photo: {
      name: { type: String },
      path: { type: String }, // e.g., "/uploads/photo/profile.jpg"
      uploadedOn: { type: String },
    },

    // 📚 Profile sections
    sections: {
      CareerPreferences: { type: [{ title: String, value: String }], default: [] },
      Education: { type: [{ title: String, value: String }], default: [] },
      KeySkills: { type: [{ title: String, value: String }], default: [] },
      Languages: { type: [{ title: String, value: String }], default: [] },
      Internships: { type: [{ title: String, value: String }], default: [] },
      Projects: { type: [{ title: String, value: String }], default: [] },
      ProfileSummary: { type: [{ title: String, value: String }], default: [] },
      Accomplishments: { type: [{ title: String, value: String }], default: [] },
      CompetitiveExams: { type: [{ title: String, value: String }], default: [] },
      Employment: { type: [{ title: String, value: String }], default: [] },
      AcademicAchievements: { type: [{ title: String, value: String }], default: [] },
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", ProfileSchema);
