const express = require('express');
const router = express.Router();
const Payment = require('../models/Payment');

// Log a new payment
router.post('/', async (req, res) => {
    try {
        const newPayment = new Payment(req.body);
        await newPayment.save();
        res.json({ success: true, payment: newPayment });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Get all payments (for admin)
router.get('/', async (req, res) => {
    try {
        const payments = await Payment.find().sort({ date: -1 }).populate('user', 'name');
        res.json({ success: true, payments });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Get payment logs for a single user
router.get('/user/:userId', async (req, res) => {
    try {
        const payments = await Payment.find({ user: req.params.userId }).sort({ date: -1 });
        res.json({ success: true, payments });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Admin: Filtered financial report by date range and type
router.get('/report', async (req, res) => {
    try {
        const { from, to, type } = req.query;
        const filter = {};
        if (type && type !== 'All') filter.type = type;
        if (from || to) {
            filter.date = {};
            if (from) filter.date.$gte = new Date(from);
            if (to) filter.date.$lte = new Date(new Date(to).setHours(23, 59, 59, 999));
        }
        const payments = await Payment.find(filter)
            .populate('user', 'name email')
            .sort({ date: -1 });
        const total = payments.reduce((sum, p) => sum + (p.amount || 0), 0);
        res.json({ success: true, payments, total });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
