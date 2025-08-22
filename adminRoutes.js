const express = require('express');
const router = express.Router();
const protect = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

router.get('/admin-dashboard', protect, authorizeRoles('admin'), (req, res) => {
  res.json({ message: 'Welcome Admin, here is your secure dashboard.' });
});

router.get('/developer-access', protect, authorizeRoles('developer', 'admin'), (req, res) => {
  res.json({ message: 'Developer tools available' });
});

router.get('/analyst-logs', protect, authorizeRoles('analyst', 'admin'), (req, res) => {
  res.json({ message: 'Analyst access to logs granted' });
});

module.exports = router;
