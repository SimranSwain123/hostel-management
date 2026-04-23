const express = require('express');
const router = express.Router();
const Document = require('../models/Document');

// Upload a new document/application
router.post('/upload', async (req, res) => {
    try {
        const { student, documentType, fileUrl, description } = req.body;
        const newDocument = new Document({
            student,
            documentType,
            fileUrl,
            description
        });
        await newDocument.save();
        res.json({ success: true, document: newDocument });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Get documents for a specific student
router.get('/student/:id', async (req, res) => {
    try {
        const documents = await Document.find({ student: req.params.id }).sort({ uploadedAt: -1 });
        res.json({ success: true, documents });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Warden/Admin: Get all documents (all students)
router.get('/', async (req, res) => {
    try {
        const documents = await Document.find().populate('student', 'name email').sort({ uploadedAt: -1 });
        res.json({ success: true, documents });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

// Warden: Approve or Reject a student application
router.put('/:id/status', async (req, res) => {
    try {
        const { status } = req.body; // 'Approved' or 'Rejected'
        const document = await Document.findByIdAndUpdate(
            req.params.id,
            { status },
            { new: true }
        );
        if (!document) return res.json({ success: false, message: 'Document not found' });
        res.json({ success: true, document });
    } catch (err) {
        res.json({ success: false, message: err.message });
    }
});

module.exports = router;
