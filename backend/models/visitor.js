const mongoose = require("mongoose");

const visitorSchema = new mongoose.Schema({
  visitorName:   { type: String, required: true },
  phone:         { type: String, required: true },
  aadhar:        { type: String },
  hostStudent:   { type: String, required: true }, // e.g. "Rahul (102-A)"
  address:       { type: String },
  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "na"],
    default: "na"
  },
  amount:        { type: Number, default: 0 },   // total amount charged
  stayDays:      { type: Number, default: 0 },   // 1 / 2 / 3 days
  messPass:      { type: Boolean, default: false }, // extra mess pass
  checkInTime:   { type: Date, default: Date.now },
  checkOutTime:  { type: Date }
});

module.exports = mongoose.model("VisitorLog", visitorSchema);
