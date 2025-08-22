const express = require('express');
const router = express.Router();
const { getComplianceStatus } = require('../controllers/complianceController');

// GET /api/compliance
router.get('/', getComplianceStatus);

module.exports = router;
