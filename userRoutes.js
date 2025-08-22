const express = require('express');
const router = express.Router();

const { register, login } = require('../controllers/authController');
const { forgotPassword } = require('../controllers/forgotPasswordController');
const { resetPassword } = require('../controllers/resetPasswordController');
const { setupMFA, verifyMFA } = require('../controllers/mfaController');
const protect = require('../middleware/authMiddleware');

// 🔍 Debug line (optional, can remove later)
console.log({ register, login, forgotPassword, resetPassword, setupMFA, verifyMFA });

// User routes
router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);

// MFA routes
router.get('/setup-mfa', protect, setupMFA);
router.post('/verify-mfa', protect, verifyMFA);

// ✅ Current user info route for frontend to check MFA status
router.get('/me', protect, async (req, res) => {
  const User = require('../models/User');
  const user = await User.findById(req.user.id);
  res.json({
    email: user.email,
    role: user.role,
    mfaEnabled: user.mfaEnabled || false,
    mfaSecret: !!user.mfaSecret, // return true/false
  });
});

module.exports = router;
