const { getIAMOverview } = require('../services/iamDataService');

const fetchIAMOverview = async (req, res) => {
  try {
    const data = await getIAMOverview();
    res.status(200).json(data);
  } catch (err) {
    console.error('IAM fetch error:', err);
    res.status(500).json({ error: 'Failed to fetch IAM data' });
  }
};

module.exports = { fetchIAMOverview };
