const express = require('express');
const router = express.Router();
const { syncGuardDutyAlerts } = require('../controllers/awsController');

router.get('/alerts/sync', syncGuardDutyAlerts);

module.exports = router;
