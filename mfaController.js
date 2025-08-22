const speakeasy = require('speakeasy');
const qrcode = require('qrcode');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.setupMFA = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'No token provided' });

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user) return res.status(404).json({ message: 'User not found' });

    // ✅ Already set up → don't generate QR again
    if (user.mfaSecret && user.mfaEnabled) {
      return res.status(200).json({ alreadySetup: true });
    }

    // ⚠️ QR shown but not verified yet → reuse same QR
    if (user.mfaSecret && !user.mfaEnabled) {
      const otpauth_url = speakeasy.otpauthURL({
        secret: user.mfaSecret,
        label: `SecureCloud(${user.email})`,
        encoding: 'base32',
      });

      qrcode.toDataURL(otpauth_url, (err, data_url) => {
        if (err) return res.status(500).json({ message: 'QR code error' });
        return res.status(200).json({ alreadySetup: false, qrImageUrl: data_url });
      });
      return;
    }

    // 🆕 First time → generate new secret + QR
    const secret = speakeasy.generateSecret({ name: `SecureCloud(${user.email})` });
    user.mfaSecret = secret.base32;
    await user.save();

    qrcode.toDataURL(secret.otpauth_url, (err, data_url) => {
      if (err) return res.status(500).json({ message: 'QR code error' });
      return res.status(200).json({ alreadySetup: false, qrImageUrl: data_url });
    });
  } catch (err) {
    console.error('Setup MFA error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

exports.verifyMFA = async (req, res) => {
  try {
    const { token } = req.body;
    const authHeader = req.headers.authorization;
    if (!authHeader) return res.status(401).json({ message: 'No token provided' });

    const jwtToken = authHeader.split(' ')[1];
    const decoded = jwt.verify(jwtToken, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || !user.mfaSecret) {
      return res.status(400).json({ message: 'MFA not setup for this user' });
    }

    const verified = speakeasy.totp.verify({
      secret: user.mfaSecret,
      encoding: 'base32',
      token,
      window: 1,
    });

    if (verified) {
      if (!user.mfaEnabled) {
        user.mfaEnabled = true;
        await user.save();
      }

      // 🔐 New token after MFA verification with role
      const newToken = jwt.sign(
        { id: user._id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );

      return res.status(200).json({ message: 'MFA verified', token: newToken });
    } else {
      return res.status(400).json({ message: 'Invalid MFA code' });
    }
  } catch (err) {
    console.error('Verify MFA error:', err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
