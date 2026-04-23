const mongoose = require("mongoose");

const tenderSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  category: { type: String, enum: ["Mess Setup", "Plumbing", "Construction", "Other"], required: true },
  status: { type: String, enum: ["Open", "Reviewing", "Awarded", "Closed"], default: "Open" },
  deadline: { type: Date },
  datePosted: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Tender", tenderSchema);
