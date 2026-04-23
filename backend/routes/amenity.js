const express = require('express');
const router = express.Router();
const Amenity = require('../models/Amenity');

// Create a new maintenance issue
router.post('/log', async (req, res) => {
    try {
        const newAmenity = new Amenity(req.body);
        await newAmenity.save();
        res.json({ success: true, amenity: newAmenity });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Get all maintenance issues
router.get('/', async (req, res) => {
    try {
        const amenities = await Amenity.find().sort({ reportedAt: -1 });
        res.json({ success: true, amenities });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Update maintenance issue status
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body;
        const amenity = await Amenity.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json({ success: true, amenity });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
