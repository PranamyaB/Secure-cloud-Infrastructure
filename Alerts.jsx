import React, { useEffect, useState } from 'react';
import axios from 'axios';

const getSeverityLabel = (severity) => {
  if (severity >= 7) return { level: 'High', color: '#f87171' };     // Red
  if (severity >= 4) return { level: 'Medium', color: '#facc15' };   // Yellow
  return { level: 'Low', color: '#4ade80' };                         // Green
};

const Alerts = () => {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/api/alerts')
      .then((res) => setAlerts(res.data))
      .catch((err) => console.error('Failed to fetch alerts', err));
  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      width: '100%',
      backgroundColor: '#eef2f7', // Light blue-gray background
      padding: '2rem',
      boxSizing: 'border-box'
    }}>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>GuardDuty Alerts</h2>

      {alerts.length === 0 ? (
        <p>No alerts found.</p>
      ) : (
        alerts.map((alert) => {
          const severity = getSeverityLabel(alert.severity);
          return (
            <div
              key={alert._id}
              style={{
                borderLeft: `8px solid ${severity.color}`,
                backgroundColor: '#ffffff',
                padding: '1rem',
                marginBottom: '1rem',
                borderRadius: '8px',
                boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
              }}
            >
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{alert.title}</h3>
              <p style={{ marginBottom: '0.5rem' }}>{alert.description}</p>
              <p style={{ margin: 0 }}>
                <strong>Severity:</strong>
                <span style={{ color: severity.color, marginLeft: '0.5rem' }}>{severity.level}</span>
              </p>
              <p style={{ margin: 0 }}><strong>Resource:</strong> {alert.resource?.ResourceType || 'Unknown'}</p>
              <p style={{ margin: 0 }}><strong>User:</strong> {alert.resource?.AccessKeyDetails?.UserName || 'N/A'}</p>
              <p style={{ fontSize: '0.85rem', marginTop: '0.5rem', color: '#6b7280' }}>
                Last updated: {new Date(alert.updatedAt).toLocaleString()}
              </p>
            </div>
          );
        })
      )}
    </div>
  );
};

export default Alerts;
