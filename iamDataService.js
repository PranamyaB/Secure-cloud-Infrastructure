const AWS = require('aws-sdk');
const iam = new AWS.IAM({ region: 'us-east-1' });

async function getIAMDetails() {
  const users = await iam.listUsers().promise();
  const roles = await iam.listRoles().promise();
  const groups = await iam.listGroups().promise();
  const passwordPolicy = await iam.getAccountPasswordPolicy().promise().catch(() => null);

  return {
    users: users.Users || [],
    roles: roles.Roles || [],
    groups: groups.Groups || [],
    passwordPolicy: passwordPolicy ? passwordPolicy.PasswordPolicy : null,
  };
}

module.exports = { getIAMOverview: getIAMDetails }; // <- Important fix
