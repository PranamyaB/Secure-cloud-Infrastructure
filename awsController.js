// src/controllers/awsController.js
const AWS = require('aws-sdk');
const Alert = require('../models/Alert');

AWS.config.update({ region: process.env.AWS_REGION });

const guardduty = new AWS.GuardDuty();

async function syncGuardDutyAlerts(req, res) {
  try {
    const detectorsResponse = await guardduty.listDetectors().promise();
    if (!detectorsResponse.DetectorIds.length) {
      return res.status(400).json({ error: 'No GuardDuty Detectors found in your account.' });
    }
    const detectorId = detectorsResponse.DetectorIds[0];

    const findingsResponse = await guardduty.listFindings({ DetectorId: detectorId }).promise();

    if (!findingsResponse.FindingIds.length) {
      return res.json({ message: 'No GuardDuty findings at this time.' });
    }

    const detailsResponse = await guardduty.getFindings({
      DetectorId: detectorId,
      FindingIds: findingsResponse.FindingIds,
    }).promise();

    for (const finding of detailsResponse.Findings) {
      await Alert.findOneAndUpdate(
        { findingId: finding.Id },
        {
          findingId: finding.Id,
          severity: finding.Severity,
          title: finding.Title,
          description: finding.Description,
          resource: finding.Resource,
          updatedAt: finding.UpdatedAt,
        },
        { upsert: true, new: true }
      );
    }

    res.json({ message: 'GuardDuty alerts synced successfully', count: detailsResponse.Findings.length });
  } catch (error) {
    console.error('Error syncing GuardDuty alerts:', error);
    res.status(500).json({ error: error.message });
  }
}

module.exports = { syncGuardDutyAlerts };
