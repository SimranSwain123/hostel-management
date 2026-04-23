const mongoose = require("mongoose");

const medicalRecordSchema = new mongoose.Schema({
  student: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true
  },
  reason: { type: String, required: true },
  doctor: { type: String, required: true },
  notes: { type: String },
  prescription: { type: String, default: "Pending diagnosis" },
  status: { 
    type: String, 
    enum: ["Pending", "Scheduled", "Healing", "Recovered"],
    default: "Pending"
  },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model("MedicalRecord", medicalRecordSchema);
