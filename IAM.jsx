// IAM.jsx

import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

const COLORS = ['#0ea5e9', '#22c55e', '#f97316', '#e11d48', '#a855f7'];

const IAM = () => {
  const [iamData, setIamData] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/iam/iam-overview')
      .then(res => {
        console.log('IAM data:', res.data);
        setIamData(res.data);
      })
      .catch(err => {
        console.error('Error fetching IAM data:', err);
      });
  }, []);

  if (!iamData) {
    return <div style={{ padding: '2rem' }}>Loading IAM data...</div>;
  }

  const { users, roles, groups, passwordPolicy } = iamData;

  const userChartData = users.map(user => ({
    name: user.UserName,
    created: new Date(user.CreateDate).toLocaleDateString(),
  }));

  const roleChartData = roles.map(role => ({
    name: role.RoleName,
    created: new Date(role.CreateDate).toLocaleDateString(),
  }));

  const groupChartData = groups.map(group => ({
    name: group.GroupName,
    users: Math.floor(Math.random() * 5 + 1), // placeholder since IAM API doesn’t provide group members by default
  }));

  return (
    <div style={{
      padding: '2rem',
      backgroundColor: '#eef2f7',
      minHeight: '100vh',
      fontFamily: 'sans-serif'
    }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', color: '#111827' }}>IAM Overview Dashboard</h2>

      {/* Charts Section */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginBottom: '2rem' }}>
        {/* Users Pie Chart */}
        <div style={{ flex: '1 1 300px', background: '#ffffff', padding: '1rem', borderRadius: '12px' }}>
          <h4>User Count</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={[{ name: 'Users', value: users.length }]} dataKey="value" nameKey="name" outerRadius={100} label>
                <Cell fill={COLORS[0]} />
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Roles Bar Chart */}
        <div style={{ flex: '1 1 300px', background: '#ffffff', padding: '1rem', borderRadius: '12px' }}>
          <h4>Total Roles</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={roleChartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey={() => 1} fill={COLORS[1]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Groups Bar Chart */}
        <div style={{ flex: '1 1 300px', background: '#ffffff', padding: '1rem', borderRadius: '12px' }}>
          <h4>Total Groups</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={groupChartData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="users" fill={COLORS[2]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Detailed User List */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#111827' }}>IAM Users</h3>
        {users.map(user => (
          <div key={user.UserId} style={{
            background: '#ffffff',
            padding: '1rem',
            borderRadius: '10px',
            marginBottom: '0.75rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <p><strong>Username:</strong> {user.UserName}</p>
            <p><strong>User ID:</strong> {user.UserId}</p>
            <p><strong>ARN:</strong> {user.Arn}</p>
            <p><strong>Created:</strong> {new Date(user.CreateDate).toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Detailed Role List */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#111827' }}>IAM Roles</h3>
        {roles.map(role => (
          <div key={role.RoleId} style={{
            background: '#ffffff',
            padding: '1rem',
            borderRadius: '10px',
            marginBottom: '0.75rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <p><strong>Role Name:</strong> {role.RoleName}</p>
            <p><strong>Role ID:</strong> {role.RoleId}</p>
            <p><strong>ARN:</strong> {role.Arn}</p>
            <p><strong>Created:</strong> {new Date(role.CreateDate).toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Detailed Group List */}
      <div style={{ marginBottom: '2rem' }}>
        <h3 style={{ marginBottom: '1rem', color: '#111827' }}>IAM Groups</h3>
        {groups.map(group => (
          <div key={group.GroupId} style={{
            background: '#ffffff',
            padding: '1rem',
            borderRadius: '10px',
            marginBottom: '0.75rem',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
          }}>
            <p><strong>Group Name:</strong> {group.GroupName}</p>
            <p><strong>Group ID:</strong> {group.GroupId}</p>
            <p><strong>ARN:</strong> {group.Arn}</p>
            <p><strong>Created:</strong> {new Date(group.CreateDate).toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Password Policy Status */}
      <div style={{
        background: '#ffffff',
        padding: '1rem',
        borderRadius: '10px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
      }}>
        <h3 style={{ marginBottom: '0.5rem' }}>Password Policy</h3>
        {passwordPolicy ? (
          <ul>
            <li><strong>Minimum Length:</strong> {passwordPolicy.MinimumPasswordLength}</li>
            <li><strong>Require Symbols:</strong> {passwordPolicy.RequireSymbols ? 'Yes' : 'No'}</li>
            <li><strong>Require Numbers:</strong> {passwordPolicy.RequireNumbers ? 'Yes' : 'No'}</li>
            <li><strong>Require Uppercase:</strong> {passwordPolicy.RequireUppercaseCharacters ? 'Yes' : 'No'}</li>
            <li><strong>Require Lowercase:</strong> {passwordPolicy.RequireLowercaseCharacters ? 'Yes' : 'No'}</li>
            <li><strong>Allow Users to Change:</strong> {passwordPolicy.AllowUsersToChangePassword ? 'Yes' : 'No'}</li>
          </ul>
        ) : (
          <p>No password policy configured.</p>
        )}
      </div>
    </div>
  );
};

export default IAM;
