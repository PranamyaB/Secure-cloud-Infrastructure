const express = require('express');
const router = express.Router();
const { fetchIAMOverview } = require('../controllers/iamDataController');

router.get('/iam-overview', fetchIAMOverview); // <-- This is your working endpoint

module.exports = router;
