const { fetchEncryptionEvents } = require('../services/encryptionMonitorService');

async function getEncryptionLogs(req, res) {
  try {
    const logs = await fetchEncryptionEvents();
    res.json(logs);
  } catch (error) {
    console.error("Error fetching encryption logs:", error);
    res.status(500).json({ error: 'Failed to fetch encryption logs' });
  }
}

module.exports = { getEncryptionLogs };
