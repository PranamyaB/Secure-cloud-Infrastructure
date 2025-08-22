import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';

import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import MFAPage from './pages/MfaPage';



// Dashboard Pages
import DashboardHome from './pages/DashboardPage'; // This is your main dashboard
import IAMDashboard from './pages/IAM';
import ComplianceDashboard from './pages/Compliance';
import AlertsDashboard from './pages/Alerts';
import AuditLogsDashboard from './pages/AuditLogs';
import DataSecurityDashboard from './pages/DataSecurity';
import NetworkSecurityDashboard from './pages/Network';

// Layout
import Sidebar from './components/Sidebar';
import LogoutButton from './components/LogoutButton';
import './styles/global.css';

const App = () => {
  const location = useLocation();
  const hideSidebarRoutes = ['/', '/register', '/forgot-password', '/mfa'];
  const isSidebarVisible = !hideSidebarRoutes.includes(location.pathname);

  return (
    <div className="app-container">
      {/* Sidebar only for dashboard-related pages */}
      {isSidebarVisible && <Sidebar />}
       {isSidebarVisible && <LogoutButton />}

      <div className="main-content" style={{ marginLeft: isSidebarVisible ? '250px' : '0', padding: '60px' }}>
        <Routes>
          {/* Auth Pages */}
          <Route path="/" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/mfa" element={<MFAPage />} />

          {/* Dashboard Pages */}
          <Route path="/dashboard" element={<DashboardHome />} />
          <Route path="/iam" element={<IAMDashboard />} />
          <Route path="/compliance" element={<ComplianceDashboard />} />
          <Route path="/alerts" element={<AlertsDashboard />} />
          <Route path="/audit-logs" element={<AuditLogsDashboard />} />
          <Route path="/data-security" element={<DataSecurityDashboard />} />
          <Route path="/network-security" element={<NetworkSecurityDashboard />} />
         
 
        </Routes>
      </div>
    </div>
  );
};

export default App;
