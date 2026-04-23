const express = require('express');
const router = express.Router();
const VisitorLog = require('../models/visitor');

// ── Add a new visitor log ──────────────────────────────────────────────────
router.post('/log', async (req, res) => {
    try {
        const { visitorName, phone, aadhar, hostStudent, address } = req.body;
        if (!visitorName || !phone || !hostStudent) {
            return res.status(400).json({ success: false, message: 'visitorName, phone and hostStudent are required.' });
        }
        const newVisitor = new VisitorLog({ visitorName, phone, aadhar, hostStudent, address });
        await newVisitor.save();
        res.json({ success: true, visitor: newVisitor });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Get ALL visitor logs (admin / warden) ─────────────────────────────────
router.get('/logs', async (req, res) => {
    try {
        const visitors = await VisitorLog.find().sort({ checkInTime: -1 });
        res.json({ success: true, visitors });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Get logs for a specific host student (partial name match) ─────────────
router.get('/logs/student/:name', async (req, res) => {
    try {
        const visitors = await VisitorLog.find({
            hostStudent: { $regex: req.params.name, $options: 'i' }
        }).sort({ checkInTime: -1 });
        res.json({ success: true, visitors });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Get only currently checked-in visitors (no checkout yet) ──────────────
router.get('/active', async (req, res) => {
    try {
        const visitors = await VisitorLog.find({ checkOutTime: null }).sort({ checkInTime: -1 });
        res.json({ success: true, visitors });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Get a single visitor by ID ────────────────────────────────────────────
router.get('/:id', async (req, res) => {
    try {
        const visitor = await VisitorLog.findById(req.params.id);
        if (!visitor) return res.status(404).json({ success: false, message: 'Visitor not found.' });
        res.json({ success: true, visitor });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Checkout a visitor ────────────────────────────────────────────────────
router.put('/checkout/:id', async (req, res) => {
    try {
        const visitor = await VisitorLog.findByIdAndUpdate(
            req.params.id,
            { checkOutTime: new Date() },
            { new: true }
        );
        if (!visitor) return res.status(404).json({ success: false, message: 'Visitor not found.' });
        res.json({ success: true, visitor });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Update visitor payment status ─────────────────────────────────────────
//    Body: { paymentStatus: "paid"|"pending"|"na", amount, stayDays, messPass }
router.put('/payment/:id', async (req, res) => {
    try {
        const { paymentStatus, amount, stayDays, messPass } = req.body;
        const updateData = { paymentStatus };
        if (amount !== undefined) updateData.amount = amount;
        if (stayDays !== undefined) updateData.stayDays = stayDays;
        if (messPass !== undefined) updateData.messPass = messPass;

        const visitor = await VisitorLog.findByIdAndUpdate(
            req.params.id,
            updateData,
            { new: true }
        );
        if (!visitor) return res.status(404).json({ success: false, message: 'Visitor not found.' });
        res.json({ success: true, visitor });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

// ── Delete a visitor record ───────────────────────────────────────────────
router.delete('/:id', async (req, res) => {
    try {
        const visitor = await VisitorLog.findByIdAndDelete(req.params.id);
        if (!visitor) return res.status(404).json({ success: false, message: 'Visitor not found.' });
        res.json({ success: true, message: 'Visitor record deleted.' });
    } catch (err) {
        res.status(500).json({ success: false, message: err.message });
    }
});

module.exports = router;
