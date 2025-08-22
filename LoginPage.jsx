import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add('login-page-bg');
    return () => document.body.classList.remove('login-page-bg');
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');

    try {
      console.log('🔁 Sending login request...');
      const res = await fetch('http://localhost:5000/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('tempToken', data.token);

        const meRes = await fetch('http://localhost:5000/api/users/me', {
          headers: {
            Authorization: `Bearer ${data.token}`,
          },
        });

        const meData = await meRes.json();

       if (meData.mfaSecret) {
  navigate('/mfa'); // 👈 Always verify if MFA was setup
} else {
  localStorage.setItem('token', data.token); // Use final token
  localStorage.removeItem('tempToken');
  navigate('/dashboard');
}
      } else {
        setError(data.message || 'Login failed');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('Login failed: server error');
    }
  };

  return (
    <div className="auth-container">
      <h2>Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Sign In</button>
      </form>
      <p>
        <Link to="/register">Create Account</Link> |{' '}
        <Link to="/forgot-password">Forgot Password?</Link>
      </p>
    </div>
  );
};

export default LoginPage;
