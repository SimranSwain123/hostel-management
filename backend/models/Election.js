const mongoose = require('mongoose');

const electionSchema = new mongoose.Schema({
  candidateName: { type: String, required: true },
  role: { type: String, required: true },
  year: { type: String, required: true },
  votes: { type: Number, default: 0 },
});

module.exports = mongoose.model('Election', electionSchema);
