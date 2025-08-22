const { fetchNetworkEvents } = require('../services/networkService');

async function getNetworkLogs(req, res) {
  try {
    const logs = await fetchNetworkEvents();
    res.json(logs);
  } catch (error) {
    console.error("Network logs fetch error:", error.message);
    res.status(500).json({ error: 'Failed to fetch network logs' });
  }
}

module.exports = { getNetworkLogs };
