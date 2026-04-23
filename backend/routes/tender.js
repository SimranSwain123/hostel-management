const express = require('express');
const router = express.Router();
const Tender = require('../models/Tender');

// Post a new tender
router.post('/', async (req, res) => {
    try {
        const newTender = new Tender(req.body);
        await newTender.save();
        res.json({ success: true, tender: newTender });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Get all tenders
router.get('/', async (req, res) => {
    try {
        const tenders = await Tender.find().sort({ datePosted: -1 });
        res.json({ success: true, tenders });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
