import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  PieChart, Pie, Cell,
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer
} from 'recharts';

const COLORS = ['#8884d8', '#82ca9d', '#ffc658', '#ff7f50', '#00bcd4'];

const AuditLogs = () => {
  const [logs, setLogs] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/auditlogs')
      .then((res) => setLogs(res.data))
      .catch((err) => console.error('Error loading audit logs', err));
  }, []);

  // Aggregated data for charts
  const eventCount = {};
  const userCount = {};

  logs.forEach(log => {
    const event = log.eventName || log.EventName || 'Unknown';
    const user = log.username || log.Username || 'N/A';

    eventCount[event] = (eventCount[event] || 0) + 1;
    userCount[user] = (userCount[user] || 0) + 1;
  });

  const eventData = Object.entries(eventCount).map(([name, value]) => ({ name, value }));
  const userData = Object.entries(userCount).map(([name, count]) => ({ name, count }));

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f3f4f6', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>CloudTrail Audit Logs</h2>

      {/* Charts Section */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', marginBottom: '2rem' }}>
        <div style={{ flex: '1 1 300px', background: '#fff', padding: '1rem', borderRadius: '8px' }}>
          <h4>Event Type Distribution</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie data={eventData} dataKey="value" nameKey="name" outerRadius={100} label>
                {eventData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex: '1 1 300px', background: '#fff', padding: '1rem', borderRadius: '8px' }}>
          <h4>Events per User</h4>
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

      {/* Logs List */}
      {logs.length === 0 ? (
        <p>No audit logs found.</p>
      ) : (
        logs.map((log) => (
          <div
            key={log._id}
            style={{
              background: '#ffffff',
              padding: '1rem',
              marginBottom: '1rem',
              borderRadius: '8px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
            }}
          >
            <p><strong>Event:</strong> {log.eventName || log.EventName || 'N/A'}</p>
            <p><strong>User:</strong> {log.username || log.Username || 'N/A'}</p>
            <p><strong>Time:</strong> {(log.eventTime || log.EventTime) ? new Date(log.eventTime || log.EventTime).toLocaleString() : 'N/A'}</p>
            <p><strong>Source:</strong> {log.cloudTrailEvent?.eventSource || log.EventSource || 'N/A'}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default AuditLogs;
