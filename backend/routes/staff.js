const express = require('express');
const router = express.Router();
const Staff = require('../models/Staff');

// Add new staff
router.post('/', async (req, res) => {
    try {
        const newStaff = new Staff(req.body);
        await newStaff.save();
        res.json({ success: true, staff: newStaff });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Get all staff members
router.get('/', async (req, res) => {
    try {
        const staff = await Staff.find().sort({ dateJoined: -1 });
        res.json({ success: true, staff });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Update staff (status, role, etc.)
router.put('/:id', async (req, res) => {
    try {
        const staff = await Staff.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!staff) return res.json({ success: false, message: 'Staff not found' });
        res.json({ success: true, staff });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Delete staff
router.delete('/:id', async (req, res) => {
    try {
        await Staff.findByIdAndDelete(req.params.id);
        res.json({ success: true, message: 'Staff removed' });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
