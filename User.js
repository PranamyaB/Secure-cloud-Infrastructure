const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  mfaSecret: String,
  role: {
    type: String,
    enum: ['admin', 'analyst', 'developer', 'security'],
    default: 'developer'
  }
});

module.exports = mongoose.model('User', userSchema);