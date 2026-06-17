const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');
const { authenticateToken } = require('../middleware/auth');
const { getRecords, getRecordById, createRecord, updateRecord, deleteRecord } = require('../controllers/dynamicController');

// Helper middleware to handle dynamic file uploads based on schema mapping
const dynamicUpload = (req, res, next) => {
    // Use upload.any() to handle dynamically named fields, including multiple files
    upload.any()(req, res, (err) => {
        if (err) return res.status(400).json({ error: err.message });
        next();
    });
};

router.get('/:schemaKey', getRecords);
router.get('/:schemaKey/:id', getRecordById);

// Protected Routes
router.post('/:schemaKey', authenticateToken, dynamicUpload, createRecord);
router.put('/:schemaKey/:id', authenticateToken, dynamicUpload, updateRecord);
router.delete('/:schemaKey/:id', authenticateToken, deleteRecord);

module.exports = router;
