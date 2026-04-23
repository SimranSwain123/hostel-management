const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  category: { type: String, enum: ["Plumbing", "Electrical", "Carpentry", "Cleaning", "Internet", "Other"], required: true },
  room: { type: String },
  description: { type: String, required: true },
  status: { type: String, enum: ["Open", "In Progress", "Resolved"], default: "Open" },
  dateFiled: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Complaint", complaintSchema);
