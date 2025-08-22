import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const ForgotPasswordPage = () => {
  const [step, setStep] = useState(1); // 1 = email input, 2 = reset form
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    document.body.classList.add('login-page-bg');
    return () => document.body.classList.remove('login-page-bg');
  }, []);

  const handleEmailSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage(data.message);
        setStep(2);
        setError('');
      } else {
        setError(data.message);
        setMessage('');
      }
    } catch {
      setError('Failed to send reset code');
      setMessage('');
    }
  };

  const handleResetSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/reset-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, code, newPassword }),
      });
      const data = await res.json();
      if (res.ok) {
        setMessage('Password reset successful. You can now log in.');
        setError('');
      } else {
        setError(data.message);
        setMessage('');
      }
    } catch {
      setError('Reset failed');
      setMessage('');
    }
  };

  return (
    <div className="auth-container">
      <h2>Forgot Password</h2>

      {step === 1 && (
        <form onSubmit={handleEmailSubmit}>
          <input
            type="email"
            placeholder="Enter your registered email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit">Send Reset Code</button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleResetSubmit}>
          <input
            type="text"
            placeholder="Enter reset code"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            required
          />
          <input
            type="password"
            placeholder="Enter new password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />
          <button type="submit">Reset Password</button>
        </form>
      )}

      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <p>
        <Link to="/">Back to Login</Link>
      </p>
    </div>
  );
};

export default ForgotPasswordPage;
