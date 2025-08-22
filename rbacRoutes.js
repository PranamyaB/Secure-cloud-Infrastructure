// File: backend/src/routes/rbacRoutes.js

const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');
const { authorizeRoles } = require('../middleware/roleMiddleware');

// ADMIN ONLY
router.get('/admin-dashboard', protect, authorizeRoles('admin'), (req, res) => {
  res.json({ message: 'Admin dashboard: confidential data' });
});

// ANALYST OR ADMIN
router.get('/analyst-logs', protect, authorizeRoles('analyst', 'admin'), (req, res) => {
  res.json({ message: 'Logs visible to analysts' });
});

// DEVELOPER OR ADMIN
router.get('/developer-tools', protect, authorizeRoles('developer', 'admin'), (req, res) => {
  res.json({ message: 'Dev environment access' });
});

module.exports = router;
