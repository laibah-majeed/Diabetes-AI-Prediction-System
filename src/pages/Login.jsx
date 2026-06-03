import { useState } from 'react';
import { getLS, setLS } from '../utils/helpers';

import { FiHeart, FiEye, FiEyeOff, FiInfo } from 'react-icons/fi';

export default function Login({ onNav }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handle = () => {
    setError('');

    if (!form.email || !form.password) {
      setError('Please fill in all fields.');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      const users = getLS('users', []);
      const user = users.find(
        u => u.email === form.email && u.password === form.password
      );

      if (!user) {
        setError('Invalid email or password.');
        setLoading(false);
        return;
      }

      setLS('isLoggedIn', true);
      setLS('currentUser', user);
      onNav('dashboard');
    }, 700);
  };

  return (
    <div className="da-auth-bg">
      <div className="da-auth-card fade-in">

        {/* LOGO */}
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

          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontWeight: 900,
              fontSize: 24,
              color: 'var(--teal-700)',
              margin: 0
            }}
          >
            Welcome Back
          </h1>

          <p style={{ color: 'var(--text-muted)', marginTop: 5, fontSize: 13 }}>
            Sign in to your diabetes prediction portal
          </p>
        </div>

        {/* ERROR */}
        {error && (
          <div
            className="alert alert-danger py-2 px-3"
            style={{ fontSize: 13, borderRadius: 10 }}
          >
            {error}
          </div>
        )}

        {/* EMAIL */}
        <div className="mb-3">
          <label
            style={{ fontSize: 12, fontWeight: 700, color: '#374151' }}
          >
            Email Address
          </label>

          <input
            className="da-input"
            type="email"
            placeholder="doctor@hospital.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
            onKeyDown={e => e.key === 'Enter' && handle()}
          />
        </div>

        {/* PASSWORD */}
        <div className="mb-4">
          <label
            style={{ fontSize: 12, fontWeight: 700, color: '#374151' }}
          >
            Password
          </label>

          <div style={{ position: 'relative' }}>
            <input
              className="da-input"
              type={showPw ? 'text' : 'password'}
              placeholder="••••••••"
              value={form.password}
              onChange={e => setForm({ ...form, password: e.target.value })}
              onKeyDown={e => e.key === 'Enter' && handle()}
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

        {/* BUTTON */}
        <button
          className="btn-teal w-100"
          onClick={handle}
          disabled={loading}
        >
          {loading ? 'Signing in…' : 'Sign In'}
        </button>

        {/* SIGNUP */}
        <p
          className="text-center mt-3 mb-0"
          style={{ fontSize: 13, color: 'var(--text-muted)' }}
        >
          Don't have an account?{' '}
          <span
            style={{ color: 'var(--teal-600)', fontWeight: 700, cursor: 'pointer' }}
            onClick={() => onNav('signup')}
          >
            Create account
          </span>
        </p>

        {/* INFO BOX */}
        <div
          className="mt-3 text-center"
          style={{
            background: 'var(--teal-50)',
            borderRadius: 10,
            padding: '9px 13px',
            fontSize: 12,
            color: 'var(--teal-700)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6
          }}
        >
          <FiInfo />
          New here? Click <strong>Create account</strong> to get started
        </div>

      </div>
    </div>
  );
}