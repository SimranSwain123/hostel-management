const express = require('express');
const router = express.Router();
const StudentMovement = require('../models/StudentMovement');

router.post('/log', async (req, res) => {
    try {
        const { user, destination, expectedReturn, type, reason } = req.body;
        const newMovement = new StudentMovement({
            user,
            destination,
            expectedReturn,
            type,
            reason
        });
        await newMovement.save();
        res.json({ success: true, movement: newMovement });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

router.get('/logs/:userId', async (req, res) => {
    try {
        const logs = await StudentMovement.find({ user: req.params.userId }).sort({ timestamp: -1 });
        res.json({ success: true, logs });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

router.get('/logs', async (req, res) => {
    try {
        // Populate the user field to get the name and other details
        const logs = await StudentMovement.find()
            .populate('user', 'name email')
            .sort({ timestamp: -1 });
        res.json({ success: true, logs });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
