const express = require('express');
const router = express.Router();
const MedicalRecord = require('../models/MedicalRecord');

// ── Book a new consultation ────────────────────────────────────────────────
router.post('/log', async (req, res) => {
    try {
        const { student, reason, doctor, notes } = req.body;
        if (!student || !reason || !doctor) {
            return res.status(400).json({ success: false, message: 'Student ID, Reason, and Doctor are required.' });
        }
        
        const newRecord = new MedicalRecord({ student, reason, doctor, notes });
        await newRecord.save();
        res.json({ success: true, record: newRecord });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Get logs for a specific student ───────────────────────────────────────
router.get('/records/:studentId', async (req, res) => {
    try {
        const records = await MedicalRecord.find({ student: req.params.studentId }).sort({ date: -1 });
        res.json({ success: true, records });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Get all logs (for Warden/Admin) ───────────────────────────────────────
router.get('/records', async (req, res) => {
    try {
        const records = await MedicalRecord.find().populate('student', 'name email').sort({ date: -1 });
        res.json({ success: true, records });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
