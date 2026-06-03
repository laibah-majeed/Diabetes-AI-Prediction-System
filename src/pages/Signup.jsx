import { useState } from 'react';
import { getLS, setLS } from '../utils/helpers';

import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiCheckCircle,
  FiHeart
} from 'react-icons/fi';

export default function Signup({ onNav }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: ''
  });

  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handle = () => {
    setError('');

    if (!form.name || !form.email || !form.password || !form.confirm) {
      setError('Please fill in all fields.');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }

    const users = getLS('users', []);

    if (users.find(u => u.email === form.email)) {
      setError('This email is already registered.');
      return;
    }

    setLS('users', [
      ...users,
      {
        id: Date.now(),
        name: form.name,
        email: form.email,
        password: form.password
      }
    ]);

    setSuccess(true);
    setTimeout(() => onNav('login'), 1800);
  };

  /* SUCCESS SCREEN */
  if (success) {
    return (
      <div className="da-auth-bg">
        <div className="da-auth-card fade-in text-center" style={{ padding: '48px 32px' }}>

          <FiCheckCircle size={60} color="#10b981" style={{ marginBottom: 14 }} />

          <h2 style={{
            fontFamily: 'var(--font-display)',
            color: 'var(--teal-600)',
            fontWeight: 900
          }}>
            Account Created!
          </h2>

          <p style={{ color: 'var(--text-muted)', marginTop: 8 }}>
            Redirecting you to login…
          </p>

        </div>
      </div>
    );
  }

  return (
    <div className="da-auth-bg">
      <div className="da-auth-card fade-in">

        {/* HEADER */}
        <div className="text-center mb-4">

          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              background: 'linear-gradient(135deg,#0d9488,#2dd4bf)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 14px',
              color: 'white'
            }}
          >
            <FiHeart size={22} />
          </div>

          <h1 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 900,
            fontSize: 22,
            color: 'var(--teal-700)',
            margin: 0
          }}>
            Create Account
          </h1>

          <p style={{
            color: 'var(--text-muted)',
            marginTop: 5,
            fontSize: 13
          }}>
            Join the diabetes prediction platform
          </p>

        </div>

        {/* ERROR */}
        {error && (
          <div className="alert alert-danger py-2 px-3"
            style={{ fontSize: 13, borderRadius: 10 }}>
            {error}
          </div>
        )}

        {/* NAME */}
        <div className="mb-3">
          <label style={{ fontSize: 12, fontWeight: 700 }}>
            <FiUser style={{ marginRight: 6 }} />
            Full Name
          </label>

          <input
            className="da-input"
            type="text"
            placeholder="Dr. Sarah Khan"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />
        </div>

        {/* EMAIL */}
        <div className="mb-3">
          <label style={{ fontSize: 12, fontWeight: 700 }}>
            <FiMail style={{ marginRight: 6 }} />
            Email Address
          </label>

          <input
            className="da-input"
            type="email"
            placeholder="doctor@hospital.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-3">
          <label style={{ fontSize: 12, fontWeight: 700 }}>
            <FiLock style={{ marginRight: 6 }} />
            Password
          </label>

          <div style={{ position: 'relative' }}>
            <input
              className="da-input"
              type={showPw ? 'text' : 'password'}
              placeholder="Min. 6 characters"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              style={{ paddingRight: 40 }}
            />

            <button
              type="button"
              onClick={() => setShowPw(!showPw)}
              style={{
                position: 'absolute',
                right: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#94a3b8'
              }}
            >
              {showPw ? <FiEyeOff size={16} /> : <FiEye size={16} />}
            </button>
          </div>
        </div>

        {/* CONFIRM PASSWORD */}
        <div className="mb-4">
          <label style={{ fontSize: 12, fontWeight: 700 }}>
            <FiLock style={{ marginRight: 6 }} />
            Confirm Password
          </label>

          <input
            className="da-input"
            type="password"
            placeholder="Repeat password"
            value={form.confirm}
            onChange={e => setForm({ ...form, confirm: e.target.value })}
          />
        </div>

        {/* BUTTON */}
        <button className="btn-teal w-100" onClick={handle}>
          Create Account
        </button>

        {/* LOGIN LINK */}
        <p className="text-center mt-3 mb-0"
          style={{ fontSize: 13, color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <span
            style={{ color: 'var(--teal-600)', fontWeight: 700, cursor: 'pointer' }}
            onClick={() => onNav('login')}
          >
            Sign in
          </span>
        </p>

      </div>
    </div>
  );
}