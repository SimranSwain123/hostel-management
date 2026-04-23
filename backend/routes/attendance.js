const express = require('express');
const router = express.Router();
const Attendance = require('../models/Attendance');
const User = require('../models/User');

// Get all students for attendance roster
router.get('/students', async (req, res) => {
    try {
        const students = await User.find({ role: 'student' }).select('_id name email');
        res.json({ success: true, students });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Get attendance for a specific date
router.get('/:date', async (req, res) => {
    try {
        const date = req.params.date;
        const records = await Attendance.find({ date }).populate('user', 'name');
        res.json({ success: true, records });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Mark or update attendance
router.post('/mark', async (req, res) => {
    try {
        const { date, user, status, name, room } = req.body;
        
        let record = await Attendance.findOne({ date, user });
        if (record) {
            record.status = status;
            await record.save();
        } else {
            record = new Attendance({ date, user, status, name, room });
            await record.save();
        }
        res.json({ success: true, record });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
