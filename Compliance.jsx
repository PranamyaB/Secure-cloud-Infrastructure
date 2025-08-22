import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  PieChart, Pie, Cell, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer
} from 'recharts';

const COLORS = ['#00C49F', '#FF8042'];

const Compliance = () => {
  const [complianceStatus, setComplianceStatus] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:5000/api/compliance')
      .then(res => setComplianceStatus(res.data))
      .catch(err => console.error('Error fetching compliance data:', err));
  }, []);

  if (!complianceStatus) return <div style={{ padding: '2rem' }}>Loading compliance data...</div>;

  const { accountId, region, status, findingsCount, lastChecked, rules } = complianceStatus;

  // Pie chart data
  const complianceCounts = {
    COMPLIANT: rules.filter(r => r.complianceType === 'COMPLIANT').length,
    NON_COMPLIANT: rules.filter(r => r.complianceType === 'NON_COMPLIANT').length
  };

  const pieData = [
    { name: 'Compliant', value: complianceCounts.COMPLIANT },
    { name: 'Non-Compliant', value: complianceCounts.NON_COMPLIANT }
  ];

  // Bar chart data
  const barData = rules
    .filter(r => r.complianceType === 'NON_COMPLIANT')
    .map(r => ({
      name: r.ruleName,
      violations: r.compliantCount
    }));

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f9f9fc', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>Compliance Overview</h2>

      <div style={{ background: '#fff', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 2px 6px rgba(0,0,0,0.05)' }}>
        <p><strong>Account:</strong> {accountId}</p>
        <p><strong>Region:</strong> {region}</p>
        <p><strong>Status:</strong> {status}</p>
        <p><strong>Findings:</strong> {findingsCount}</p>
        <p><strong>Last Checked:</strong> {new Date(lastChecked).toLocaleString()}</p>
      </div>

      <h3 style={{ marginTop: '2rem' }}>Compliance Summary</h3>
      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
        <div style={{ flex: '1 1 300px', background: '#fff', padding: '1rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
          <h4>Compliant vs Non-Compliant</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                label
                outerRadius={100}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div style={{ flex: '2 1 500px', background: '#fff', padding: '1rem', borderRadius: '12px', boxShadow: '0 1px 4px rgba(0,0,0,0.1)' }}>
          <h4>Non-Compliant Rules</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} angle={-30} textAnchor="end" interval={0} />
              <YAxis />
              <Tooltip />
              <Bar dataKey="violations" fill="#FF8042" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <h3 style={{ marginTop: '2rem' }}>All Compliance Rules</h3>
      <div style={{ marginTop: '1rem' }}>
        {rules && rules.length > 0 ? (
          rules.map((rule, idx) => (
            <div key={idx} style={{ marginBottom: '1rem', padding: '1rem', background: '#fff', border: '1px solid #ddd', borderRadius: '8px' }}>
              <p><strong>Rule:</strong> {rule.ruleName}</p>
              <p><strong>Status:</strong> {rule.complianceType}</p>
              <p><strong>Contributors:</strong> {rule.compliantCount}</p>
            </div>
          ))
        ) : (
          <p>No compliance rules found.</p>
        )}
      </div>
    </div>
  );
};

export default Compliance;
