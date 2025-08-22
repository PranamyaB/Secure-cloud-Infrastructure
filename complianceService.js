const AWS = require('aws-sdk');
const config = new AWS.Config({ region: 'us-east-1' });
const configService = new AWS.ConfigService(config);

async function fetchComplianceData() {
  const summary = await configService.getComplianceSummaryByConfigRule().promise();
  const complianceList = await configService.describeComplianceByConfigRule().promise();

  const rules = (complianceList.ComplianceByConfigRules || []).map(rule => ({
    ruleName: rule.ConfigRuleName,
    complianceType: rule.Compliance.ComplianceType,
    compliantCount: rule.Compliance.ComplianceContributorCount?.CappedCount || 0
  }));

  return {
    status: summary.ComplianceSummary.NonCompliantResourceCount.CappedCount > 0 ? 'Non-Compliant' : 'Compliant',
    findingsCount: summary.ComplianceSummary.NonCompliantResourceCount.CappedCount,
    accountId: AWS.config.credentials?.accessKeyId || 'hidden',
    region: AWS.config.region,
    lastChecked: new Date().toISOString(),
    rules
  };
}

module.exports = { fetchComplianceData };
