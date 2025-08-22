const AWS = require('aws-sdk');
const cloudwatchlogs = new AWS.CloudWatchLogs();

function extractUser(parsed) {
  const id = parsed.userIdentity || {};

  // 1. Service invocation (e.g., AWS services acting)
  if (id.type === 'AWSService') {
    return id.invokedBy || 'AWS Service';
  }

  // 2. Direct IAM user
  if (id.userName) {
    return `${id.userName} (IAM)`;
  }

  // 3. Assumed role or federated user
  if (id.sessionContext?.sessionIssuer?.userName) {
    const roleName = id.sessionContext.sessionIssuer.userName;
    const roleType = getRoleType(roleName);
    return `${roleName} (${roleType})`;
  }

  // 4. Extract from ARN
  if (id.arn) {
    const parts = id.arn.split('/');
    const name = parts[parts.length - 1];
    const roleType = getRoleType(name);
    return `${name} (${roleType})`;
  }

  return 'Unknown';
}

function getRoleType(name) {
  if (!name) return 'Unknown';
  const lower = name.toLowerCase();
  if (lower.includes('admin')) return 'Admin';
  if (lower.includes('dev')) return 'Developer';
  if (lower.includes('read')) return 'ReadOnly';
  if (lower.includes('audit')) return 'Auditor';
  return 'Other';
}

async function fetchEncryptionEvents() {
  const logGroupName = 'aws-cloudtrail-logs-099066653212-e86f6df4';

  const params = {
    logGroupName,
    limit: 100,
  };

  const response = await cloudwatchlogs.filterLogEvents(params).promise();

  const keywords = [
    'GenerateDataKey',
    'Encrypt',
    'Decrypt',
    'GetKeyRotationStatus',
    'PutObject',
    'GetObject',
    'DeleteObject',
    'PutBucketPolicy',
    'PutObjectAcl',
    'CreateKey',
    'ScheduleKeyDeletion',
  ];

  const relevantEvents = response.events.filter(event => {
    try {
      const parsed = JSON.parse(event.message);
      return keywords.includes(parsed.eventName);
    } catch {
      return false;
    }
  });

  return relevantEvents.map(event => {
    const parsed = JSON.parse(event.message);
    return {
      timestamp: event.timestamp,
      action: parsed.eventName,
      user: extractUser(parsed),
      resource:
        parsed.resources?.[0]?.ARN ||
        parsed.requestParameters?.keyId ||
        parsed.requestParameters?.bucketName ||
        parsed.requestParameters?.key ||
        'N/A',
      source: parsed.eventSource,
      region: parsed.awsRegion,
    };
  });
}

module.exports = { fetchEncryptionEvents };
