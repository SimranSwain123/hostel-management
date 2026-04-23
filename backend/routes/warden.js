const express = require('express');
const router = express.Router();
const WardenProfile = require('../models/WardenProfile');

// Get warden profile by user id
router.get('/profile/:userId', async (req, res) => {
    try {
        const profile = await WardenProfile.findOne({ user: req.params.userId }).populate("user", "name email");
        if (profile) return res.json({ success: true, profile });
        res.json({ success: false, message: "Profile not found" });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Create or update warden profile
router.post('/profile', async (req, res) => {
    try {
        const { userId, ...profileData } = req.body;
        let profile = await WardenProfile.findOne({ user: userId });

        if (profile) {
            profile = await WardenProfile.findOneAndUpdate({ user: userId }, profileData, { new: true });
        } else {
            profile = new WardenProfile({ user: userId, ...profileData });
            await profile.save();
        }
        res.json({ success: true, profile });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
