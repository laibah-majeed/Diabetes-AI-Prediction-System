import { Icons } from './Icons';
import { getLS } from '../utils/helpers';

const navItems = [
  { id: 'dashboard', label: 'Dashboard',  icon: 'Dashboard' },
  { id: 'predict',   label: 'Predict',    icon: 'Predict'   },
  { id: 'history',   label: 'History',    icon: 'History'   },
  { id: 'reports',   label: 'Reports',    icon: 'Reports'   },
  { id: 'settings',  label: 'Settings',   icon: 'Settings'  },
];

export default function Sidebar({ active, onNav }) {
  const user = getLS('currentUser', {});

  return (
    <aside className="da-sidebar">
      {/* Logo */}
      <div className="d-flex align-items-center gap-2 mb-4 px-1">
        <div
          style={{
            width: 38, height: 38, borderRadius: 10,
            background: 'rgba(255,255,255,0.18)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white',
          }}
        >
          <Icons.Heart size={18} />
        </div>
        <div>
          <div style={{ fontFamily: 'var(--font-display)', color: 'white', fontWeight: 900, fontSize: 17, letterSpacing: '-0.3px', lineHeight: 1 }}>
            DiabetesAI
          </div>
          <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 9.5, letterSpacing: '0.07em', textTransform: 'uppercase' }}>
            Prediction System
          </div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-grow-1">
        {navItems.map(item => {
          const Ico = Icons[item.icon];
          return (
            <button
              key={item.id}
              className={`da-nav-item${active === item.id ? ' active' : ''}`}
              onClick={() => onNav(item.id)}
            >
              <Ico size={16} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* User + Logout */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.18)', paddingTop: 14, marginTop: 8 }}>
        <div className="d-flex align-items-center gap-2 px-1 mb-2">
          <div
            style={{
              width: 32, height: 32, borderRadius: '50%',
              background: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 13, fontWeight: 800, color: 'white',
              fontFamily: 'var(--font-display)',
            }}
          >
            {user?.name?.[0]?.toUpperCase() || 'U'}
          </div>
          <div style={{ overflow: 'hidden', flex: 1 }}>
            <div style={{ color: 'white', fontWeight: 700, fontSize: 12.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.name || 'Doctor'}
            </div>
            <div style={{ color: 'rgba(255,255,255,0.5)', fontSize: 10.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {user?.email || ''}
            </div>
          </div>
        </div>
        <button className="da-nav-item" onClick={() => onNav('logout')}>
          <Icons.Logout size={15} />
          Logout
        </button>
      </div>
    </aside>
  );
}
