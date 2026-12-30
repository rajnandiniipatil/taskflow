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

export default function Register() {
  const { user, register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  if (user) return <Navigate to="/dashboard" replace />;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.password) {
      setError('Name, email and password are required');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    setSubmitting(true);
    try {
      await register(form.name.trim(), form.email.trim(), form.password);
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
        <div className="auth-card auth-card-split auth-card-register">
          <div className="auth-visual-panel" aria-hidden="true">
            <div className="auth-visual-copy">
              <span className="auth-eyebrow">New Workspace</span>
              <p className="auth-visual-headline">
                Organize your tasks with gentle clarity.
              </p>
              <p className="auth-visual-text">
                Create your personal workspace to track priorities, deadlines, and steady progress.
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

                <rect x="210" y="108" width="70" height="50" rx="8" fill="#FFFFFF" stroke="#E2DACD" strokeWidth="1.3" />
                <rect x="221" y="121" width="30" height="4.5" rx="2.25" fill="#BBD9E2" />
                <rect x="221" y="132" width="46" height="3.8" rx="1.9" fill="#E8E3DA" />
                <rect x="221" y="141" width="34" height="3.8" rx="1.9" fill="#E8E3DA" />
              </svg>
            </div>
          </div>

          <div className="auth-form-panel">
            <div className="auth-brand-wrap">
              <span className="auth-brand-text">TaskFlow</span>
              <span className="auth-brand-rule" aria-hidden="true" />
            </div>

            <h1>Create Your Account</h1>
            <p className="auth-subtitle">Start organizing your day with TaskFlow.</p>

            <Alert message={error} />

            <form onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <input
                  id="name"
                  name="name"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={handleChange}
                  autoComplete="name"
                />
              </div>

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
                    placeholder="At least 6 characters"
                    value={form.password}
                    onChange={handleChange}
                    autoComplete="new-password"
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

              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="password-input-wrap">
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Re-enter your password"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowConfirmPassword((prev) => !prev)}
                    aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                    aria-pressed={showConfirmPassword}
                  >
                    <PasswordEyeIcon visible={showConfirmPassword} />
                  </button>
                </div>
              </div>

              <button className="btn btn-primary btn-block auth-submit-btn" disabled={submitting}>
                {submitting ? 'Creating account...' : 'Create Account'}
              </button>
            </form>

            <p className="auth-footer">
              Already have an account? <Link to="/login">Log In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
