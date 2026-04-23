const mongoose = require("mongoose");

const paymentSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User" }, // optional for quick visitor payments
  type: { type: String, enum: ["Hostel Fee", "Mess Bill", "Visitor Pass", "Fine"], required: true },
  amount: { type: Number, required: true },
  transactionId: { type: String, required: true },
  status: { type: String, enum: ["Success", "Pending", "Failed"], default: "Success" },
  date: { type: Date, default: Date.now },
  notes: { type: String }
});

module.exports = mongoose.model("Payment", paymentSchema);
