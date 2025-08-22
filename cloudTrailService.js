const AWS = require('aws-sdk');
const cloudwatchlogs = new AWS.CloudWatchLogs();

/**
 * Attempts to extract user info from CloudTrail event JSON,
 * handling various identity formats seen in AssumeRole, etc.
 */
function extractUser(parsed) {
  const id = parsed.userIdentity || {};

  // IAM User
  if (id.userName) {
    return `${id.userName} (IAM User)`;
  }

  // Assumed Role - sessionIssuer userName is usually the role name
  if (id.sessionContext?.sessionIssuer?.userName) {
    return `${id.sessionContext.sessionIssuer.userName} (Assumed Role)`;
  }

  // For AssumeRole, principalId often contains the role/session info
  if (id.principalId) {
    // principalId might look like "AROAI...:session-name"
    if (id.principalId.includes(':')) {
      return `${id.principalId} (PrincipalId with session)`;
    }
    return `${id.principalId} (PrincipalId)`;
  }

  // Try ARN parsing, sometimes contains role or user
  if (id.arn) {
    const arnParts = id.arn.split('/');
    const lastPart = arnParts[arnParts.length - 1];
    if (lastPart.toLowerCase().includes('role') || lastPart.toLowerCase().includes('user') || lastPart.toLowerCase().includes('session')) {
      return `${lastPart} (From ARN)`;
    }
    return lastPart;
  }

  // Some events have 'invokedBy' or other fields under eventMetadata or additionalEventData
  if (parsed.invokedBy) {
    return `${parsed.invokedBy} (invokedBy)`;
  }

  // Check additionalEventData for user info
  if (parsed.additionalEventData?.LoginTo) {
    return `LoginTo:${parsed.additionalEventData.LoginTo}`;
  }

  // Last fallback: type field or unknown
  if (id.type) {
    return `${id.type} (Type)`;
  }

  return 'Unknown User';
}

/**
 * Extract service/source info from eventSource or other fields.
 */
function extractSource(parsed) {
  if (parsed.eventSource) {
    // eventSource usually something like "config.amazonaws.com"
    const servicePrefix = parsed.eventSource.split('.')[0];
    return servicePrefix.charAt(0).toUpperCase() + servicePrefix.slice(1);
  }

  if (parsed.serviceEventDetails?.serviceName) {
    return parsed.serviceEventDetails.serviceName;
  }

  // Some events might have recipientAccountId or eventCategory fields
  if (parsed.recipientAccountId) {
    return `Account: ${parsed.recipientAccountId}`;
  }

  if (parsed.eventCategory) {
    return parsed.eventCategory;
  }

  return 'Unknown Source';
}

async function fetchCloudTrailLogs(logGroupName = '/aws/cloudtrail/logs') {
  const params = {
    logGroupName,
    limit: 100,
  };

  const response = await cloudwatchlogs.filterLogEvents(params).promise();

  const relevantEvents = response.events.filter(event => {
    try {
      const parsed = JSON.parse(event.message);
      return !!parsed.eventName;
    } catch {
      return false;
    }
  });

  relevantEvents.forEach(event => {
    const parsed = JSON.parse(event.message);
    if (parsed.eventName === 'AssumeRole' && (!parsed.userIdentity || Object.keys(parsed.userIdentity).length === 0)) {
      console.log('DEBUG AssumeRole event with missing userIdentity:', JSON.stringify(parsed, null, 2));
    }
  });

  return relevantEvents.map(event => {
    const parsed = JSON.parse(event.message);

    return {
      event: parsed.eventName || 'Unknown Event',
      user: extractUser(parsed),
      time: new Date(event.timestamp).toLocaleString(),
      source: extractSource(parsed),
      resource:
        parsed.resources?.[0]?.ARN ||
        parsed.requestParameters?.keyId ||
        parsed.requestParameters?.bucketName ||
        parsed.requestParameters?.key ||
        'N/A',
      eventTime: new Date(event.timestamp),
      raw: parsed,
    };
  });
}


module.exports = { fetchCloudTrailLogs };
