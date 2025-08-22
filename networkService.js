const AWS = require('aws-sdk');
const cloudwatchlogs = new AWS.CloudWatchLogs();

async function fetchNetworkEvents() {
  const logGroupName = 'aws-cloudtrail-logs-099066653212-e86f6df4';

  const params = {
    logGroupName,
    limit: 100, // Increase if needed, CloudWatch supports up to 10,000 per page
  };

  try {
    const response = await cloudwatchlogs.filterLogEvents(params).promise();

    const events = response.events.map(event => {
      try {
        const parsed = JSON.parse(event.message);

        const isNetworkEvent =
          ['ec2.amazonaws.com', 'vpc.amazonaws.com'].includes(parsed.eventSource) ||
          [
            'CreateSecurityGroup',
            'AuthorizeSecurityGroupIngress',
            'AuthorizeSecurityGroupEgress',
            'ModifyNetworkInterfaceAttribute',
            'AttachNetworkInterface',
            'DetachNetworkInterface',
            'CreateNetworkAcl',
            'DeleteNetworkAcl',
            'CreateRoute',
            'ReplaceRoute',
            'DeleteRoute',
            'CreateSubnet',
            'DeleteSubnet'
          ].includes(parsed.eventName);

        if (!isNetworkEvent) return null;

        return {
          timestamp: event.timestamp,
          action: parsed.eventName,
          user:
            parsed.userIdentity?.userName ||
            parsed.userIdentity?.sessionContext?.sessionIssuer?.userName ||
            parsed.userIdentity?.arn?.split('/').pop() ||
            'unknown',
          source: parsed.eventSource,
          region: parsed.awsRegion,
        };
      } catch (err) {
        console.warn('Failed to parse log event:', err.message);
        return null;
      }
    });

    return events.filter(e => e !== null);
  } catch (error) {
    console.error('Failed to fetch CloudWatch events:', error.message);
    throw error;
  }
}

module.exports = { fetchNetworkEvents };
