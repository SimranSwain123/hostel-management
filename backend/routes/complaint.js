const express = require('express');
const router = express.Router();
const Complaint = require('../models/Complaint');

// File a new complaint
router.post('/', async (req, res) => {
    try {
        const newComplaint = new Complaint(req.body);
        await newComplaint.save();
        res.json({ success: true, complaint: newComplaint });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Get all complaints
router.get('/', async (req, res) => {
    try {
        const complaints = await Complaint.find().sort({ dateFiled: -1 }).populate('student', 'name email');
        res.json({ success: true, complaints });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
