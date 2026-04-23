const mongoose = require("mongoose");

const attendanceSchema = new mongoose.Schema({
  date: { type: String, required: true }, // Format YYYY-MM-DD
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String },
  room: { type: String },
  status: { type: String, enum: ["Present", "Absent", "Leave"], required: true }
});

// Compound index to ensure one record per user per day
attendanceSchema.index({ date: 1, user: 1 }, { unique: true });

module.exports = mongoose.model("Attendance", attendanceSchema);
