const express = require('express');
const router = express.Router();

const {
  getAllAuditLogs,
  syncAuditLogs
} = require('../controllers/auditController');

router.get('/', getAllAuditLogs);
router.get('/sync', syncAuditLogs);

module.exports = router;
