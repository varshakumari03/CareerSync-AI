const router = require("express").Router();
const mongoose = require("mongoose");
const Job = require("../models/Job");
const auth = require("../middleware/auth");

router.use(auth);

router.get("/stats/summary", async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user.id });
    const stats = { total: jobs.length, Applied: 0, Interview: 0, Selected: 0, Rejected: 0 };
    jobs.forEach(job => { stats[job.status] = (stats[job.status] || 0) + 1; });
    res.json(stats);
  } catch (error) { res.status(500).json({ message: error.message }); }
});

router.get("/", async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json({ count: jobs.length, jobs });
  } catch (error) { res.status(500).json({ message: error.message }); }
});

router.post("/", async (req, res) => {
  try {
    const { companyName, jobRole, jobLocation, applicationDate, status, jobDescription, jobUrl } = req.body;
    if (!companyName || !jobRole) return res.status(400).json({ message: "Company name and job role are required" });
    const job = await Job.create({
      user: req.user.id, companyName, jobRole, jobLocation, applicationDate, status, jobDescription, jobUrl
    });
    res.status(201).json({ message: "Application created", job });
  } catch (error) { res.status(400).json({ message: error.message }); }
});

router.put("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid job ID" });
    const allowed = ["companyName", "jobRole", "jobLocation", "applicationDate", "status", "jobDescription", "jobUrl"];
    const updates = {};
    allowed.forEach(key => { if (req.body[key] !== undefined) updates[key] = req.body[key]; });
    const job = await Job.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id }, updates,
      { new: true, runValidators: true }
    );
    if (!job) return res.status(404).json({ message: "Application not found" });
    res.json({ message: "Application updated", job });
  } catch (error) { res.status(400).json({ message: error.message }); }
});

router.delete("/:id", async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid job ID" });
    const job = await Job.findOneAndDelete({ _id: req.params.id, user: req.user.id });
    if (!job) return res.status(404).json({ message: "Application not found" });
    res.json({ message: "Application deleted" });
  } catch (error) { res.status(500).json({ message: error.message }); }
});

module.exports = router;
