const { fetchComplianceData } = require('../services/complianceService');

const getComplianceStatus = async (req, res) => {
  try {
    const data = await fetchComplianceData();
    res.status(200).json(data);
  } catch (error) {
    console.error('Compliance fetch error:', error);
    res.status(500).json({ error: 'Failed to fetch compliance status' });
  }
};

module.exports = { getComplianceStatus };
