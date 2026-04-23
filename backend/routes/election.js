const express = require('express');
const router = express.Router();
const Election = require('../models/Election');

// Get all candidates
router.get('/', async (req, res) => {
    try {
        const candidates = await Election.find().sort({ votes: -1 });
        res.json({ success: true, candidates });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Register a new candidate (Optional, for admin panel later)
router.post('/register', async (req, res) => {
    try {
        const { candidateName, role, year } = req.body;
        const newCandidate = new Election({ candidateName, role, year });
        await newCandidate.save();
        res.json({ success: true, candidate: newCandidate });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Vote for a candidate
router.post('/vote/:id', async (req, res) => {
    try {
        const candidate = await Election.findByIdAndUpdate(
            req.params.id,
            { $inc: { votes: 1 } },
            { new: true }
        );
        res.json({ success: true, candidate });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
