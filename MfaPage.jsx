import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MfaPage = () => {
  const [qrCode, setQrCode] = useState('');
  const [alreadyEnabled, setAlreadyEnabled] = useState(false);
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const token = localStorage.getItem('tempToken');

  useEffect(() => {
    document.body.classList.add('login-page-bg');
    return () => document.body.classList.remove('login-page-bg');
  }, []);

  useEffect(() => {
    const checkMfaStatus = async () => {
      try {
        const meRes = await fetch('http://localhost:5000/api/users/me', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const meData = await meRes.json();

        if (meData.mfaSecret) {
          setAlreadyEnabled(true); // Show only 6-digit input
        } else {
          const res = await fetch('http://localhost:5000/api/users/setup-mfa', {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          });
          const data = await res.json();
          setQrCode(data.qrCode); // Show QR to scan
        }
      } catch (err) {
        setError('Failed to load MFA setup');
        console.error(err);
      }
    };

    checkMfaStatus();
  }, [token]);

  const handleVerify = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await fetch('http://localhost:5000/api/users/verify-mfa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ token: code }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('token', data.token);
        localStorage.removeItem('tempToken');
        navigate('/dashboard');
      } else {
        setError(data.message || 'Invalid code');
      }
    } catch (err) {
      setError('Server error');
      console.error(err);
    }
  };

  return (
    <div className="auth-container">
      <h2>Multi-Factor Authentication</h2>

      {!alreadyEnabled && qrCode && (
        <div>
          <p>Scan this QR code with your Authenticator app:</p>
          <img src={qrCode} alt="QR Code" />
        </div>
      )}

      <form onSubmit={handleVerify}>
        <input
          type="text"
          placeholder="Enter 6-digit code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Verify</button>
      </form>
    </div>
  );
};

export default MfaPage;
