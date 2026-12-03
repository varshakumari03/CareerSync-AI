
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

const app = express();

// ------------------------------------
// CORS CONFIGURATION
// ------------------------------------

const allowedOrigins = [
  "https://career-sync-ai-delta.vercel.app",
  "http://localhost:5173",
  ...(process.env.CLIENT_URL || "")
    .split(",")
    .map((origin) => origin.trim().replace(/\/+$/, ""))
    .filter(Boolean)
];

const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests without an Origin header (e.g. server-to-server)
    const isAllowedOrigin =
      !origin ||
      allowedOrigins.includes(origin);

    // Allow Vercel preview deployments for this project
    const isVercelPreview =
      origin &&
      /^https:\/\/career-sync-[a-z0-9-]+-career-sync-ai\.vercel\.app$/.test(
        origin
      );

    if (isAllowedOrigin || isVercelPreview) {
      return callback(null, true);
    }

    console.log("Blocked CORS origin:", origin);
    return callback(new Error("CORS origin not allowed"));
  },

  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
};

// CORS must be registered before API routes
app.use(cors(corsOptions));

// ------------------------------------
// MIDDLEWARE
// ------------------------------------

app.use(express.json({ limit: "1mb" }));

// ------------------------------------
// API ROUTES
// ------------------------------------

app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false
  }),
  require("./routes/authRoutes")
);

app.use("/api/jobs", require("./routes/jobRoutes"));

// ------------------------------------
// BASIC ROUTES
// ------------------------------------

app.get("/", (req, res) => {
  res.status(200).send("CareerSync AI API is running");
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "API is healthy"
  });
});

// ------------------------------------
// 404 HANDLER
// ------------------------------------

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found"
  });
});

// ------------------------------------
// GLOBAL ERROR HANDLER
// ------------------------------------

app.use((err, req, res, next) => {
  console.error("Server Error:", err.message);

  if (err.message.includes("CORS")) {
    return res.status(403).json({
      success: false,
      message: "CORS origin not allowed"
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal server error"
  });
});

// ------------------------------------
// DATABASE + SERVER START
// ------------------------------------

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`CareerSync AI backend running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Database startup failed:", error.message);
    process.exit(1);
  });

