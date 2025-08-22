const express = require('express');
const router = express.Router();
const { getNetworkLogs } = require('../controllers/networkController');

router.get('/', getNetworkLogs);

module.exports = router;
