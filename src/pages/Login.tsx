import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getUsers } from '../utils/storage';
import { getToken, setToken } from '../utils/auth';
import HoneypotField from '../components/HoneypotField';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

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

    // HONEYPOT CHECK:
    // If the hidden field has any value, a bot filled the form.
    // We silently block the submission without telling the bot why,
    // so it can't adjust its behavior to bypass the check.
    if (honeypot) {
      return;
    }

    const users = getUsers();
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      setToken(user.id);
      navigate('/home');
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Login</h2>

        {error && <p className="error">{error}</p>}

        <form onSubmit={handleSubmit}>
          {/*
            * HoneypotField is placed INSIDE the form so bots that
            * scan and auto-fill the form will see and fill this field.
            * It must be inside <form> to be part of the submission context.
            */}
          <HoneypotField value={honeypot} onChange={setHoneypot} />

          <div className="form-group">
            <label htmlFor="login-email">Email</label>
            <input
              id="login-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="login-password">Password</label>
            <input
              id="login-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <button type="submit" className="btn btn-primary btn-full">
            Login
          </button>
        </form>

        <p className="auth-link">
          Don&apos;t have an account? <Link to="/signup">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
