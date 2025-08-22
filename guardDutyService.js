const AWS = require('aws-sdk');

// Use environment variables
AWS.config.update({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
});

const gd = new AWS.GuardDuty();

// ✅ Replace this with your actual Detector ID (hardcoded)
const detectorId = '1ccb6777907f53a1d480e193afd9a46e';

async function fetchGuardDutyFindings() {
  try {
    // Step 1: List Finding IDs
    const { FindingIds } = await gd.listFindings({
      DetectorId: detectorId,
      MaxResults: 10
    }).promise();

    if (!FindingIds || FindingIds.length === 0) {
      return [];
    }

    // Step 2: Get the details of the findings
    const { Findings } = await gd.getFindings({
      DetectorId: detectorId,
      FindingIds
    }).promise();

    // Step 3: Format findings
    return Findings.map(f => ({
      id: f.Id,
      type: f.Type,
      severity: f.Severity,
      title: f.Title,
      description: f.Description,
      resource: f.Resource,
      service: f.Service,
      region: f.Region,
      updatedAt: f.UpdatedAt,
    }));
  } catch (error) {
    console.error("Error fetching GuardDuty findings:", error.message);
    throw error;
  }
}

module.exports = { fetchGuardDutyFindings };
