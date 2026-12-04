
const dns = require("dns");

// ------------------------------------
// DNS CONFIGURATION
// ------------------------------------

dns.setServers(["8.8.8.8", "8.8.4.4"]);

require("dotenv").config();

// ------------------------------------
// IMPORT DEPENDENCIES
// ------------------------------------

const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

// ------------------------------------
// INITIALIZE EXPRESS
// ------------------------------------

const app = express();

// IMPORTANT: Trust Render's reverse proxy.
// This allows Express to correctly identify client IPs.
app.set("trust proxy", 1);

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
    // Allow requests without an Origin header
    const isAllowedOrigin =
      !origin || allowedOrigins.includes(origin);

    // Allow Vercel preview deployments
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

  methods: [
    "GET",
    "POST",
    "PUT",
    "PATCH",
    "DELETE",
    "OPTIONS"
  ],

  allowedHeaders: [
    "Content-Type",
    "Authorization"
  ]
};

// Register CORS before API routes
app.use(cors(corsOptions));

// ------------------------------------
// GLOBAL MIDDLEWARE
// ------------------------------------

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// ------------------------------------
// RATE LIMITER CONFIGURATION
// ------------------------------------

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,

  // Maximum requests per IP
  limit: 100,

  standardHeaders: true,
  legacyHeaders: false,

  message: {
    success: false,
    message: "Too many requests. Please try again later."
  }
});

// ------------------------------------
// API ROUTES
// ------------------------------------

// Authentication routes with rate limiting
app.use(
  "/api/auth",
  authLimiter,
  require("./routes/authRoutes")
);

// Job routes
app.use(
  "/api/jobs",
  require("./routes/jobRoutes")
);

// ------------------------------------
// BASIC ROUTES
// ------------------------------------

app.get("/", (req, res) => {
  res.status(200).send("CareerSync AI API is running");
});

// Health check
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
      console.log(
        `CareerSync AI backend running on port ${PORT}`
      );
    });
  })
  .catch((error) => {
    console.error(
      "Database startup failed:",
      error.message
    );

    process.exit(1);
  });
