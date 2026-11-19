const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  companyName: { type: String, required: true, trim: true },
  jobRole: { type: String, required: true, trim: true },
  jobLocation: { type: String, default: "Not specified", trim: true },
  applicationDate: { type: Date, default: Date.now },
  status: { type: String, enum: ["Applied", "Interview", "Selected", "Rejected"], default: "Applied" },
  jobDescription: { type: String, default: "" },
  jobUrl: { type: String, default: "" }
}, { timestamps: true });

module.exports = mongoose.model("Job", jobSchema);
