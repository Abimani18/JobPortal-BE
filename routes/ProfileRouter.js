

// const express = require("express");
// const router = express.Router();
// const authMiddleware = require("../middleware/auth");
// const profileController = require("../controller/ProfileController");

// // ✅ GET profile
// router.get("/", authMiddleware, profileController.getProfile);

// // ✅ POST save profile
// router.post("/", authMiddleware, profileController.saveProfile);

// // ✅ Upload Photo
// router.post(
//   "/upload-photo",
//   authMiddleware,
//   profileController.uploadPhoto.single("photo"),
//   profileController.uploadProfilePhoto
// );

// // ✅ Upload Resume
// router.post(
//   "/upload-resume",
//   authMiddleware,
//   profileController.uploadResume.single("resume"),
//   profileController.uploadProfileResume
// );

// // ✅ Delete Resume
// router.delete(
//   "/delete-resume",
//   authMiddleware,
//   profileController.deleteResume
// );

// module.exports = router;


const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const profileController = require("../controller/ProfileController");

// --------------------- Profile Routes ---------------------

// ✅ GET Profile (fetch user profile)
router.get("/", authMiddleware, profileController.getProfile);

// ✅ Save / Update Profile (POST can be used for both create/update)
router.post("/", authMiddleware, profileController.saveProfile);

// --------------------- Profile Photo ---------------------

// ✅ Upload Profile Photo
router.post(
  "/upload-photo",
  authMiddleware,
  profileController.uploadPhoto.single("photo"), // Field name = "photo"
  profileController.uploadProfilePhoto
);

// ✅ Delete Profile Photo
router.delete(
  "/delete-photo",
  authMiddleware,
  profileController.deleteProfilePhoto
);

// --------------------- Resume ---------------------

// ✅ Upload Resume
router.post(
  "/upload-resume",
  authMiddleware,
  profileController.uploadResume.single("resume"), // Field name = "resume"
  profileController.uploadProfileResume
);

// ✅ Delete Resume
router.delete(
  "/delete-resume",
  authMiddleware,
  profileController.deleteResume
);

module.exports = router;
