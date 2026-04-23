const mongoose = require("mongoose");

const studentProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  phone: { type: String },
  year: { type: Number },
  branch: { type: String },
  registrationNo: { type: String },
  roomNo: { type: String },
  address: { type: String },
  aadhar: { type: String },
  parentsDetails: { type: String },
  bankDetails: { type: String },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("StudentProfile", studentProfileSchema);
