const mongoose = require('mongoose');

const amenitySchema = new mongoose.Schema({
  amenity: { type: String, required: true },
  priority: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ['Pending', 'Fixing', 'Resolved'], default: 'Pending' },
  reportedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Amenity', amenitySchema);
