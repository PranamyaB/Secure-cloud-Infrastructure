import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import DashboardPage from '../pages/DashboardPage';
import Compliance from '../pages/Compliance';
import DataSecurity from '../pages/DataSecurity';
import NetworkSecurity from '../pages/Network';
import IAM from '../pages/IAM';
import Alerts from '../pages/Alerts';
import AuditLogs from '../pages/AuditLogs';

const AppRoutes = () => (
  <div className="app-container">
    <Sidebar />
    <div className="main-content">
      <Routes>
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="compliance" element={<Compliance />} />
        <Route path="data-security" element={<DataSecurity />} />
        <Route path="network-security" element={<NetworkSecurity />} />
        <Route path="iam" element={<IAM />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="audit-logs" element={<AuditLogs />} />
      </Routes>
    </div>
  </div>
);

export default AppRoutes;
