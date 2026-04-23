const express = require('express');
const router = express.Router();
const LeaveRequest = require('../models/LeaveRequest');

// Student submits a leave request
router.post('/', async (req, res) => {
    try {
        const newRequest = new LeaveRequest(req.body);
        await newRequest.save();
        res.json({ success: true, request: newRequest });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Warden gets all leave requests
router.get('/', async (req, res) => {
    try {
        const requests = await LeaveRequest.find().sort({ appliedAt: -1 }).populate('student', 'name email');
        res.json({ success: true, requests });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Warden updates leave request status
router.put('/:id', async (req, res) => {
    try {
        const { status } = req.body;
        const request = await LeaveRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json({ success: true, request });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
