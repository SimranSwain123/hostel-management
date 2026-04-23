const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  phone: { type: String, required: true },
  shift: { type: String, enum: ["Morning", "Evening", "Night"], required: true },
  salary: { type: Number },
  dateJoined: { type: Date, default: Date.now },
  status: { type: String, enum: ["Active", "On Leave", "Resigned"], default: "Active" }
});

module.exports = mongoose.model("Staff", staffSchema);
