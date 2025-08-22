import React from 'react';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        position: 'fixed',
        top: '20px',
        right: '20px',
        backgroundColor: '#ff4d4d',
        color: 'white',
        border: 'none',
        padding: '10px 16px',
        borderRadius: '6px',
        cursor: 'pointer',
        zIndex: 1100,
        boxShadow: '0 2px 6px rgba(0, 0, 0, 0.1)'
      }}
    >
      Logout
    </button>
  );
};

export default LogoutButton;
