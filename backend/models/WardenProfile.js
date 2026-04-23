const mongoose = require("mongoose");

const wardenProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  name: { type: String },
  phone: { type: String },
  joiningDate: { type: String },
  dateOfBirth: { type: String },
  bloodGroup: { type: String },
  address: { type: String },
  aadhar: { type: String },
  bankDetails: { type: String }
});

module.exports = mongoose.model("WardenProfile", wardenProfileSchema);
