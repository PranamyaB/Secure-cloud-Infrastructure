import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();
    useEffect(() => {
    document.body.classList.add('login-page-bg');
    return () => document.body.classList.remove('login-page-bg');
  }, []);

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/users/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password }),
      });
      
       const data = await res.json();
    if (res.ok) {
      setError('');
      setSuccess(data.message); // Show success message
      setTimeout(() => {
        navigate('/');
      }, 2000); // Redirect after 2 seconds
    } else {
      setError(data.message);
      setSuccess('');
    }
  } catch {
    setError('Registration failed');
    setSuccess('');
  }
};

  return (
    <div className="auth-container">
      <h2>Create Account</h2>
      <form onSubmit={handleRegister}>
        <input type="text" placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Register</button>
      </form>
      {success && <p style={{ color: 'green' }}>{success}</p>}
{error && <p className="error-text">{error}</p>}
      <p><Link to="/">Back to Login</Link></p>
    </div>
  );
};
export default RegisterPage;