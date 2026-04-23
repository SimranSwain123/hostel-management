const express = require('express');
const router = express.Router();
const Notice = require('../models/Notice');

// ── Broadcast a new notice ─────────────────────────────────────────────────
router.post('/broadcast', async (req, res) => {
    try {
        const { title, content, author, targetAudience, isUrgent } = req.body;
        
        if (!title || !content || !author) {
            return res.status(400).json({ success: false, message: 'Title, Content, and Author are required.' });
        }
        
        const newNotice = new Notice({ 
            title, 
            content, 
            author, 
            targetAudience, 
            isUrgent 
        });
        
        await newNotice.save();
        res.json({ success: true, notice: newNotice });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Get all notices ────────────────────────────────────────────────────────
router.get('/', async (req, res) => {
    try {
        const notices = await Notice.find().populate('author', 'name email role').sort({ datePosted: -1 });
        res.json({ success: true, notices });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
