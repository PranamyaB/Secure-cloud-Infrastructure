// controllers/resetPasswordController.js
const User = require('../models/User');
const bcrypt = require('bcryptjs');

exports.resetPassword = async (req, res) => {
  const { email, code, newPassword } = req.body;

  try {
    const user = await User.findOne({ email });
    if (
      !user ||
      user.resetCode !== code ||
      !user.resetCodeExpiry ||
      Date.now() > user.resetCodeExpiry
    ) {
      return res.status(400).json({ message: 'Invalid or expired reset code' });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    user.password = hashed;

    user.resetCode = undefined;
    user.resetCodeExpiry = undefined;

    await user.save();

    res.status(200).json({ message: 'Password reset successful' });
  } catch (err) {
    console.error('Reset password error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};
