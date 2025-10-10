// const express = require("express");
// const cors = require("cors");
// const morgan = require("morgan");
// const path = require("path");

// // Routes
// const UserRouter = require("./routes/UserRouter");
// const JobRouter = require("./routes/JobRouter");
// const ProfileRouter = require("./routes/ProfileRouter");

// const app = express();

// // --------------------- Middlewares ---------------------
// app.use(express.json()); // Parse JSON bodies
// app.use(express.urlencoded({ extended: true })); // Parse URL-encoded bodies
// app.use(cors()); // Enable CORS
// app.use(morgan("dev")); // Logging

// // --------------------- Static Files ---------------------
// // Serve uploaded files (photos, resumes, etc.)
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // --------------------- API Routes ---------------------
// app.use("/api/user", UserRouter);
// app.use("/api/job", JobRouter);
// app.use("/api/profile", ProfileRouter);

// // --------------------- Root Endpoint ---------------------
// app.get("/", (req, res) => {
//   res.send("✅ Imaggar Job Portal API is running...");
// });

// // --------------------- 404 Handler ---------------------
// app.use((req, res) => {
//   res.status(404).json({ error: "Route not found" });
// });

// // --------------------- Error Handler ---------------------
// app.use((err, req, res, next) => {
//   console.error(err.stack);
//   res.status(500).json({ error: "Internal Server Error" });
// });

// module.exports = app;


const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");

// Routes
const UserRouter = require("./routes/UserRouter");
const JobRouter = require("./routes/JobRouter");
const ProfileRouter = require("./routes/ProfileRouter");

const app = express();

// --------------------- Middlewares ---------------------

// Body parsers for JSON and URL-encoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Enable CORS for React frontend with credentials support
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

// Logging middleware
app.use(morgan("dev"));

// --------------------- Static Files ---------------------

// Serve uploaded files (photos, resumes, etc.) from uploads folder
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// --------------------- API Routes ---------------------

// Mount user, job, and profile routers
app.use("/api/user", UserRouter);
app.use("/api/job", JobRouter);
app.use("/api/profile", ProfileRouter);

// --------------------- Root Endpoint ---------------------

app.get("/", (req, res) => {
  res.send("✅ Imaggar Job Portal API is running...");
});

// --------------------- 404 Handler ---------------------

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// --------------------- Error Handler ---------------------

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal Server Error" });
});

module.exports = app;
