const mongoose = require('mongoose');

const auditLogSchema = new mongoose.Schema({
  eventId: String,
  eventName: String,
  eventTime: Date,
  username: String,
  eventSource: String,
  cloudTrailEvent: Object,
}, { timestamps: true });

module.exports = mongoose.model('AuditLog', auditLogSchema);
