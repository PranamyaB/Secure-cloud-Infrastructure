const AuditLog = require('../models/auditLogModel');
const { fetchCloudTrailLogs } = require('../services/cloudTrailService');

async function getAllAuditLogs(req, res) {
  try {
    const logs = await AuditLog.find().sort({ eventTime: -1 });
    res.json(logs);
  } catch (error) {
    console.error("Failed to get audit logs:", error);
    res.status(500).json({ error: 'Failed to get audit logs' });
  }
}

async function syncAuditLogs(req, res) {
  try {
    const logs = await fetchCloudTrailLogs();

    if (!logs.length) {
      console.warn("No logs returned from CloudTrail");
    }

    // Insert logs without duplicates by unique eventTime + event + user combo (optional)
    // Here simple insertMany, but consider upsert for production
    await AuditLog.insertMany(logs);

    res.json({ message: 'Audit logs synced', count: logs.length });
  } catch (error) {
    console.error("Failed to sync audit logs:", error);
    res.status(500).json({ error: 'Failed to sync audit logs' });
  }
}

module.exports = {
  getAllAuditLogs,
  syncAuditLogs
};
