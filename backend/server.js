

const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

const app = express();



const allowedOrigins = [
  "https://career-sync-ai-delta.vercel.app",
  "https://career-sync-7r2glbkvi-career-sync-ai.vercel.app",
  "http://localhost:5173",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map(origin => origin.trim().replace(/\/$/, ""))
    .filter(Boolean)
];

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }

    console.log("Blocked CORS origin:", origin);
    return callback(new Error("Origin not allowed by CORS"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

// CORS must be before all API routes
app.use(cors(corsOptions));

// Parse JSON requests
app.use(express.json({ limit: "1mb" }));



app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100
  }),
  require("./routes/authRoutes")
);

app.use("/api/jobs", require("./routes/jobRoutes"));



app.get("/", (req, res) => {
  res.send("AI Job Tracker API is running");
});



app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy"
  });
});



app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  if (err.message.includes("CORS")) {
    return res.status(403).json({
      success: false,
      message: "CORS origin not allowed"
    });
  }

  res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});



const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend running on port ${PORT}`);
    });
  })
  .catch(error => {
    console.error(
      "Database startup failed:",
      error.message
    );
    process.exit(1);
  });
