const mongoose = require('mongoose');

const alertSchema = new mongoose.Schema({
  findingId: { type: String, unique: true, required: true },
  severity: Number,
  title: String,
  description: String,
  resource: Object,
  updatedAt: Date,
}, { timestamps: true });

module.exports = mongoose.model('Alert', alertSchema);
