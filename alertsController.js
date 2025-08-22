const Alert = require('../models/Alert'); 
const { fetchGuardDutyFindings } = require('../services/guardDutyService');

async function getGuardDutyAlerts(req, res) {
  try {
    const findings = await fetchGuardDutyFindings();

    let insertedCount = 0;

    for (const f of findings) {
      const existing = await Alert.findOne({ findingId: f.id });
      if (!existing) {
        await Alert.create({
          findingId: f.id,
          severity: f.severity,
          title: f.title,
          description: f.description,
          resource: f.resource,
          // no need to manually set updatedAt if mongoose timestamps enabled
        });
        insertedCount++;
      }
    }

    res.json({ message: 'GuardDuty alerts synced successfully', count: insertedCount });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

// Get stored alerts from MongoDB, sorted newest first
async function getStoredAlerts(req, res) {
  try {
    const alerts = await Alert.find().sort({ updatedAt: -1 });
    res.json(alerts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

module.exports = { getGuardDutyAlerts, getStoredAlerts };
