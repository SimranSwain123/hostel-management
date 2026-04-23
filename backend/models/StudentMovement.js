const mongoose = require("mongoose");

const movementSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  destination: { type: String },
  expectedReturn: { type: Date },
  actualReturn: { type: Date },
  type: { type: String, enum: ["IN", "OUT"], required: true },
  timestamp: { type: Date, default: Date.now },
  reason: { type: String }
});

module.exports = mongoose.model("StudentMovement", movementSchema);
