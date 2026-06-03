import { useState } from 'react';
import { getLS } from '../utils/helpers';

import {
  FiUser,
  FiMail,
  FiInfo,
  FiCheckCircle,
  FiMonitor,
  FiCode,
  FiDatabase,
  FiCpu
} from 'react-icons/fi';

export default function Settings() {
  const user = getLS('currentUser', {});
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const infoRows = [
    ['System', 'DiabetesAI Prediction System'],
    ['Version', '1.0.0'],
    ['Theme', 'CoachPro Teal / Mint'],
    ['Framework', 'React 18 + Vite'],
    ['Styling', 'Bootstrap 5 + Custom CSS'],
    ['Storage', 'Browser LocalStorage'],
  ];

  return (
    <div className="fade-in" style={{ padding: '22px 26px', maxWidth: 600 }}>

      {/* ACCOUNT SETTINGS */}
      <div className="da-card mb-3" style={{ overflow: 'hidden' }}>

        <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--teal-100)' }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>
            Account Settings
          </h3>
        </div>

        <div style={{ padding: 22 }}>

          {/* PROFILE CARD */}
          <div
            className="d-flex align-items-center gap-3 p-3 mb-3"
            style={{ background: 'var(--teal-50)', borderRadius: 12 }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: '50%',
                background: 'linear-gradient(135deg,#0d9488,#2dd4bf)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 20,
                fontWeight: 900,
                color: 'white'
              }}
            >
              <FiUser />
            </div>

            <div>
              <div style={{ fontWeight: 800, fontSize: 15 }}>
                {user?.name || 'User'}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {user?.email || ''}
              </div>
            </div>
          </div>

          {/* FIELDS */}
          {[
            ['Full Name', user?.name, <FiUser />],
            ['Email Address', user?.email, <FiMail />]
          ].map(([label, value, icon]) => (
            <div className="mb-3" key={label}>
              <label
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  color: '#374151',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  marginBottom: 4
                }}
              >
                {icon}
                {label}
              </label>

              <input className="da-input" defaultValue={value} disabled />
            </div>
          ))}

          {/* INFO BOX */}
          <div
            style={{
              background: '#fffbeb',
              border: '1px solid #fcd34d',
              borderRadius: 10,
              padding: '10px 13px',
              fontSize: 12.5,
              color: '#92400e',
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            <FiInfo />
            Profile editing requires a complete backend integration.
          </div>

          {/* SUCCESS */}
          {saved && (
            <div
              className="alert alert-success py-2 px-3"
              style={{ fontSize: 12.5, borderRadius: 10 }}
            >
              <FiCheckCircle style={{ marginRight: 6 }} />
              Settings saved successfully!
            </div>
          )}

          <button className="btn-teal" style={{ minWidth: 130 }} onClick={handleSave}>
            Save Changes
          </button>
        </div>
      </div>

      {/* SYSTEM INFO */}
      <div className="da-card" style={{ overflow: 'hidden' }}>

        <div style={{ padding: '16px 22px', borderBottom: '1px solid var(--teal-100)' }}>
          <h3 style={{ margin: 0, fontSize: 15, fontWeight: 800 }}>
            System Information
          </h3>
        </div>

        <div style={{ padding: '0 22px 10px' }}>
          {infoRows.map(([k, v]) => (
            <div
              key={k}
              className="d-flex justify-content-between py-2"
              style={{
                borderBottom: '1px solid var(--teal-50)',
                fontSize: 13,
                alignItems: 'center'
              }}
            >
              <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
                <FiMonitor size={14} />
                {k}
              </span>

              <span
                style={{
                  color: 'var(--text-dark)',
                  fontWeight: 700,
                  fontFamily: 'var(--font-mono)',
                  fontSize: 12
                }}
              >
                {v}
              </span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}