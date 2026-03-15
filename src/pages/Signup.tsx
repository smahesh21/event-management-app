import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUsers, saveUsers } from '../utils/storage';
import { getToken } from '../utils/auth';
import { User } from '../types';
import HoneypotField from '../components/HoneypotField';

const Signup: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Honeypot state — tracks the hidden field's value.
  // Real users will never fill this; only bots will.
  const [honeypot, setHoneypot] = useState('');

  const navigate = useNavigate();

  useEffect(() => {
    if (getToken()) {
      navigate('/home', { replace: true });
    }
  }, [navigate]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // HONEYPOT CHECK:
    // If the hidden field has any value, a bot filled the form.
    // We silently block the submission without telling the bot why,
    // so it can't adjust its behavior to bypass the check.
    if (honeypot) {
      return;
    }

    const users = getUsers();

    if (users.find((u) => u.email === email)) {
      setError('An account with this email already exists.');
      return;
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      password,
    };

    saveUsers([...users, newUser]);
    setSuccess('Account created successfully! Redirecting to login...');
    setTimeout(() => navigate('/login'), 1500);
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Sign Up</h2>

        {error && <p className="error">{error}</p>}
        {success && <p className="success">{success}</p>}

        <form onSubmit={handleSubmit}>
          {/*
            * HoneypotField is placed INSIDE the form so bots that
            * scan and auto-fill the form will see and fill this field.
            * It must be inside <form> to be part of the submission context.
            */}
          <HoneypotField value={honeypot} onChange={setHoneypot} />

          <div className="form-group">
            <label htmlFor="signup-name">Full Name</label>
            <input
              id="signup-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="signup-email">Email</label>
            <input
              id="signup-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Create a password"
              minLength={6}
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Create Account
          </button>
        </form>

        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
