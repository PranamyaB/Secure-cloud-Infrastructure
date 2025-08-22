import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, PieChart, Pie, Cell, ResponsiveContainer
} from 'recharts';

const COLORS = ['#00bcd4', '#ff7f50', '#ffc658', '#82ca9d', '#8884d8', '#a4de6c'];

const DataSecurity = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/datasecurity')
      .then(res => setLogs(res.data))
      .catch(err => console.error("Failed to load encryption logs", err));
  }, []);

  const eventCount = {};
  const userCount = {};

  logs.forEach(log => {
    eventCount[log.action] = (eventCount[log.action] || 0) + 1;
    userCount[log.user] = (userCount[log.user] || 0) + 1;
  });

  const eventData = Object.entries(eventCount).map(([name, value]) => ({ name, value }));
  const userData = Object.entries(userCount).map(([name, count]) => ({ name, count }));

  return (
    <div style={{ padding: '2rem', backgroundColor: '#eef2f7', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '1.5rem' }}>Data Security & Encryption Events</h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ flex: '1 1 300px', background: '#fff', padding: '1rem', borderRadius: '8px' }}>
          <h4>Event Type Distribution</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={eventData} dataKey="value" nameKey="name" outerRadius={90} label>
                {eventData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex: '1 1 300px', background: '#fff', padding: '1rem', borderRadius: '8px' }}>
          <h4>Events by User</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={userData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="count" fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: '#fff', padding: '1rem', borderRadius: '8px' }}>
        <h4 style={{ marginBottom: '1rem' }}>Detailed Encryption Logs</h4>
        {logs.length === 0 ? (
          <p>No data security events found.</p>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: '#e5e7eb' }}>
              <tr>
                <th style={thStyle}>Time</th>
                <th style={thStyle}>Action</th>
                <th style={thStyle}>User</th>
                <th style={thStyle}>Source</th>
                <th style={thStyle}>Resource</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, index) => (
                <tr key={index} style={{ backgroundColor: index % 2 === 0 ? '#f9fafb' : '#ffffff' }}>
                  <td style={tdStyle}>{new Date(log.timestamp).toLocaleString()}</td>
                  <td style={tdStyle}>{log.action}</td>
                  <td style={tdStyle}>{log.user}</td>
                  <td style={tdStyle}>{log.source}</td>
                  <td style={tdStyle}>{log.resource}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

const thStyle = { padding: '0.75rem', border: '1px solid #ccc' };
const tdStyle = { padding: '0.75rem', border: '1px solid #ccc' };

export default DataSecurity;
