import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { getErrorMessage } from '../api/axios';
import Alert from '../components/Alert';

function PasswordEyeIcon({ visible }) {
  return visible ? (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20c-7 0-11-8-11-8a21.77 21.77 0 0 1 5.06-5.94" />
      <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a21.8 21.8 0 0 1-2.16 3.19" />
      <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24" />
      <path d="M1 1l22 22" />
    </svg>
  ) : (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export default function Login() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  // Already logged in? Skip the form.
  if (user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email.trim() || !form.password) {
      setError('Please enter your email and password');
      return;
    }
    setSubmitting(true);
    try {
      await login(form.email.trim(), form.password);
      navigate('/dashboard');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-announcement">
        TaskFlow Workspace — Calm, thoughtful organization for every day
      </div>

      <div className="auth-container">
        <div className="auth-card auth-card-split">
          <div className="auth-visual-panel" aria-hidden="true">
            <div className="auth-visual-copy">
              <span className="auth-eyebrow">Calm Focus</span>
              <p className="auth-visual-headline">
                A quiet space for your daily priorities.
              </p>
              <p className="auth-visual-text">
                Pick up right where you left off and move through your tasks with clarity.
              </p>
            </div>

            <div className="auth-illustration">
              <svg viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M58 205V106C58 51.8761 101.876 8 156 8C210.124 8 254 51.8761 254 106V205H58Z" fill="#FAF7F2" stroke="#DCE5E7" strokeWidth="1.5" />
                <circle cx="206" cy="60" r="21" fill="#E8F3F6" />

                <path d="M156 154V82" stroke="#1D5C43" strokeWidth="2.1" strokeLinecap="round" />
                <path d="M156 125C136 123 120 109 118 91C137 92 152 106 156 125Z" fill="#7AB89B" />
                <path d="M156 114C178 110 194 94 195 75C175 77 160 92 156 114Z" fill="#008659" />
                <path d="M156 93C141 86 133 70 136 54C152 60 160 76 156 93Z" fill="#A5D1BC" />
                <path d="M156 140C173 138 186 128 188 114C172 115 160 125 156 140Z" fill="#469674" />

                <path d="M128 153H184L177 192C176.3 196 172.8 199 168.7 199H143.3C139.2 199 135.7 196 135 192L128 153Z" fill="#FFFFFF" stroke="#D8CFC1" strokeWidth="1.5" />
                <rect x="122" y="146" width="68" height="8" rx="4" fill="#F2ECE2" stroke="#D8CFC1" strokeWidth="1.5" />

                <rect x="34" y="118" width="72" height="52" rx="8" fill="#FFFFFF" stroke="#E2DACD" strokeWidth="1.3" />
                <circle cx="47" cy="134" r="3.5" fill="#008659" />
                <rect x="56" y="131.5" width="36" height="4.5" rx="2.25" fill="#D5DDD8" />
                <rect x="44" y="144" width="50" height="3.8" rx="1.9" fill="#E8E3DA" />
                <rect x="44" y="153" width="34" height="3.8" rx="1.9" fill="#E8E3DA" />
              </svg>
            </div>
          </div>

          <div className="auth-form-panel">
            <div className="auth-brand-wrap">
              <span className="auth-brand-text">TaskFlow</span>
              <span className="auth-brand-rule" aria-hidden="true" />
            </div>

            <h1>Welcome Back</h1>
            <p className="auth-subtitle">Your workspace is waiting for you.</p>

            <Alert message={error} />

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <div className="password-input-wrap">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    aria-pressed={showPassword}
                  >
                    <PasswordEyeIcon visible={showPassword} />
                  </button>
                </div>
              </div>

              <button className="btn btn-primary btn-block auth-submit-btn" disabled={submitting}>
                {submitting ? 'Logging in...' : 'Log In'}
              </button>
            </form>

            <p className="auth-footer">
              Don&apos;t have an account? <Link to="/register">Create Account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
