import { useState, useRef, useEffect } from 'react';
import { getLS } from '../utils/helpers';
import { Icons } from './Icons';

import {
  FiActivity,
  FiSearch,
  FiBell,
  FiAlertTriangle,
  FiCheckCircle,
  FiDownload,
  FiFileText,
  FiInfo
} from 'react-icons/fi';

const pageTitles = {
  dashboard: 'Dashboard',
  predict: 'New Prediction',
  history: 'Prediction History',
  reports: 'Reports',
  settings: 'Settings',
};

export default function Navbar({ page, notifications = [], onClearAll, onRemove }) {
  const user = getLS('currentUser', {});
  const [showNotifs, setShowNotifs] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const notifRef = useRef(null);
  const searchRef = useRef(null);
  const unread = notifications.length;

  useEffect(() => {
    const handler = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifs(false);
      if (searchRef.current && !searchRef.current.contains(e.target)) setShowSearch(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const notifIcon = (type) => {
    if (type === 'prediction') return <FiActivity />;
    if (type === 'report') return <FiFileText />;
    if (type === 'download') return <FiDownload />;
    return <FiInfo />;
  };

  return (
    <header className="da-navbar">
      <div>
        <p style={{ margin: 0, fontSize: 11.5, color: 'var(--teal-500)', fontWeight: 600 }}>
          Welcome back, {user?.name?.split(' ')[0] || 'Doctor'} <FiActivity style={{ marginLeft: 4 }} />
        </p>

        <h2 style={{ margin: 0, fontSize: 21, fontWeight: 900, color: 'var(--text-dark)', fontFamily: 'var(--font-display)', lineHeight: 1.1 }}>
          {pageTitles[page] || 'Dashboard'}
        </h2>
      </div>

      <div className="d-flex align-items-center gap-3">

        {/* Search */}
        <div ref={searchRef} style={{ position: 'relative' }}>
          <button
            onClick={() => { setShowSearch(s => !s); setShowNotifs(false); }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: showSearch ? 'var(--teal-100)' : 'var(--teal-50)',
              border: '1px solid var(--teal-100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--teal-600)'
            }}
          >
            <FiSearch size={15} />
          </button>

          {showSearch && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: 44,
              width: 280,
              background: 'white',
              borderRadius: 12,
              boxShadow: '0 8px 32px rgba(0,0,0,0.13)',
              border: '1px solid #e2e8f0',
              zIndex: 999,
              overflow: 'hidden'
            }}>
              <div style={{ padding: '10px 12px', borderBottom: '1px solid #f1f5f9' }}>
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder="Search predictions, patients..."
                  style={{
                    width: '100%',
                    border: '1px solid var(--teal-200)',
                    borderRadius: 8,
                    padding: '7px 12px',
                    fontSize: 13,
                    outline: 'none',
                    fontFamily: 'var(--font-body)',
                    color: 'var(--text-dark)'
                  }}
                />
              </div>

              {(() => {
                const history = getLS('predictionHistory', []);
                const results = searchQuery.trim()
                  ? history.filter(h =>
                      h.patientName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      h.result?.toLowerCase().includes(searchQuery.toLowerCase()) ||
                      h.risk?.toLowerCase().includes(searchQuery.toLowerCase())
                    ).slice(0, 5)
                  : [];

                return results.length > 0 ? (
                  <div style={{ maxHeight: 220, overflowY: 'auto' }}>
                    {results.map((r, i) => (
                      <div key={i} style={{ padding: '9px 14px', borderBottom: '1px solid #f8fafc', display: 'flex', alignItems: 'center', gap: 10 }}>
                        <span style={{ fontSize: 18 }}>
                          {r.isDiabetic ? <FiAlertTriangle color="#ef4444" /> : <FiCheckCircle color="#10b981" />}
                        </span>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 700 }}>{r.patientName}</div>
                          <div style={{ fontSize: 11, color: '#94a3b8' }}>
                            {r.result} · {r.risk} Risk · {r.datetime}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : searchQuery.trim() ? (
                  <div style={{ padding: '16px', textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>
                    No results found
                  </div>
                ) : (
                  <div style={{ padding: '16px', textAlign: 'center', color: '#94a3b8', fontSize: 13 }}>
                    Type to search patients...
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div ref={notifRef} style={{ position: 'relative' }}>
          <button
            onClick={() => { setShowNotifs(s => !s); setShowSearch(false); }}
            style={{
              width: 36,
              height: 36,
              borderRadius: 10,
              background: showNotifs ? 'var(--teal-100)' : 'var(--teal-50)',
              border: '1px solid var(--teal-100)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: 'var(--teal-600)',
              position: 'relative'
            }}
          >
            <FiBell size={16} />

            {unread > 0 && (
              <span style={{
                position: 'absolute',
                top: -4,
                right: -4,
                minWidth: 17,
                height: 17,
                borderRadius: '50%',
                background: '#ef4444',
                color: 'white',
                fontSize: 10,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                border: '2px solid white',
                padding: '0 3px'
              }}>
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </button>

          {showNotifs && (
            <div style={{
              position: 'absolute',
              right: 0,
              top: 44,
              width: 300,
              background: 'white',
              borderRadius: 12,
              boxShadow: '0 8px 32px rgba(0,0,0,0.13)',
              border: '1px solid #e2e8f0',
              zIndex: 999,
              overflow: 'hidden'
            }}>
              <div style={{
                padding: '11px 14px',
                borderBottom: '1px solid #f1f5f9',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}>
                <span style={{ fontSize: 13, fontWeight: 800 }}>
                  Notifications {unread > 0 && (
                    <span style={{
                      background: '#ef4444',
                      color: 'white',
                      borderRadius: 10,
                      fontSize: 10,
                      padding: '1px 6px',
                      marginLeft: 4
                    }}>
                      {unread}
                    </span>
                  )}
                </span>

                {unread > 0 && (
                  <button onClick={onClearAll} style={{
                    fontSize: 11,
                    color: 'var(--teal-600)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 700
                  }}>
                    Clear all
                  </button>
                )}
              </div>

              {notifications.length === 0 ? (
                <div style={{ padding: '28px 16px', textAlign: 'center' }}>
                  <FiBell size={32} style={{ marginBottom: 8 }} />
                  <div style={{ fontSize: 13, fontWeight: 700 }}>No notifications</div>
                  <div style={{ fontSize: 12, color: '#94a3b8' }}>
                    Predictions & reports will appear here
                  </div>
                </div>
              ) : (
                <div style={{ maxHeight: 300, overflowY: 'auto' }}>
                  {notifications.map(n => (
                    <div key={n.id} style={{
                      padding: '10px 14px',
                      borderBottom: '1px solid #f8fafc',
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10
                    }}>
                      <span style={{ fontSize: 20 }}>{notifIcon(n.type)}</span>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 12.5, fontWeight: 600 }}>{n.msg}</div>
                        <div style={{ fontSize: 11, color: '#94a3b8' }}>{n.time}</div>
                      </div>
                      <button
                        onClick={() => onRemove(n.id)}
                        style={{
                          background: 'none',
                          border: 'none',
                          color: '#cbd5e1',
                          cursor: 'pointer',
                          fontSize: 16
                        }}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="d-flex align-items-center gap-2">
          <div style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'linear-gradient(135deg,#0d9488,#2dd4bf)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 14,
            fontWeight: 900,
            color: 'white'
          }}>
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>

          <span style={{ fontSize: 13, fontWeight: 700 }}>
            {user?.name || 'Doctor'}
          </span>
        </div>

      </div>
    </header>
  );
}