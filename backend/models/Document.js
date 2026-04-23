const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema({
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  documentType: { type: String, required: true },
  fileUrl: { type: String, required: true }, // We'll store a mock URL/string for now
  status: { type: String, enum: ['Pending', 'Approved', 'Rejected'], default: 'Pending' },
  uploadedAt: { type: Date, default: Date.now },
  description: { type: String }
});

module.exports = mongoose.model('Document', documentSchema);
