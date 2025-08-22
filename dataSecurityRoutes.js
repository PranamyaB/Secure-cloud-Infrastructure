const express = require('express');
const router = express.Router();
const { getEncryptionLogs } = require('../controllers/encryptionMonitorController');

router.get('/', getEncryptionLogs);

module.exports = router;
