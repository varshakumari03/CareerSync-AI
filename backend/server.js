const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const rateLimit = require("express-rate-limit");
const connectDB = require("./config/db");

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));
app.use("/api/auth", rateLimit({ windowMs: 15 * 60 * 1000, limit: 100 }), require("./routes/authRoutes"));
app.use("/api/jobs", require("./routes/jobRoutes"));

app.get("/", (_req, res) => res.send("AI Job Tracker API is running"));
app.get("/api/health", (_req, res) => res.json({ success: true, message: "API is healthy" }));

const PORT = process.env.PORT || 5000;
connectDB()
  .then(() => app.listen(PORT, () => console.log(`Backend running at http://localhost:${PORT}`)))
  .catch(error => { console.error("Database startup failed:", error.message); process.exit(1); });
