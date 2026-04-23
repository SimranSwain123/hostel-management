const mongoose = require("mongoose");

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  targetAudience: { type: String, enum: ["Student", "Staff", "All", "All Users (Staff, Wardens, Students)", "Only Students", "Only Wardens & Staff"], default: "All" },
  isUrgent: { type: Boolean, default: false },
  datePosted: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Notice", noticeSchema);
