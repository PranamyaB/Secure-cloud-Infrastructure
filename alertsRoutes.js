const express = require('express');
const router = express.Router();
const { getGuardDutyAlerts, getStoredAlerts } = require('../controllers/alertsController');

router.get('/sync', getGuardDutyAlerts); // to sync from AWS
router.get('/', getStoredAlerts);        // to get alerts from MongoDB

module.exports = router;
