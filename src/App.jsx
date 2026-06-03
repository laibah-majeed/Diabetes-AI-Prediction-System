import { useState, useCallback } from 'react';
import { getLS, removeLS } from './utils/helpers';

import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import History from './pages/History';
import Reports from './pages/Reports';
import Settings from './pages/Settings';

import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import PredictionForm from './components/PredictionForm';

function DashboardShell({ onLogout }) {
  const [page, setPage] = useState('dashboard');
  const [notifications, setNotifications] = useState([]);

  const addNotification = useCallback((msg, type = 'info') => {
    const id = Date.now();
    setNotifications(prev => [{ id, msg, type, time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }) }, ...prev]);
  }, []);

  const clearNotifications = useCallback(() => setNotifications([]), []);
  const removeNotification = useCallback((id) => setNotifications(prev => prev.filter(n => n.id !== id)), []);

  const navigate = (id) => {
    if (id === 'logout') {
      removeLS('isLoggedIn');
      removeLS('currentUser');
      onLogout();
      return;
    }
    setPage(id);
  };

  const pageContent = {
    dashboard: <Dashboard onNav={setPage} />,
    predict: <PredictionForm onNotify={addNotification} />,
    history: <History />,
    reports: <Reports />,
    settings: <Settings />,
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--page-bg)' }}>
      <Sidebar active={page} onNav={navigate} />
      <div style={{ marginLeft: 220, flex: 1, display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
        <Navbar
          page={page}
          notifications={notifications}
          onClearAll={clearNotifications}
          onRemove={removeNotification}
        />
        <main style={{ flex: 1 }}>
          {pageContent[page] || pageContent.dashboard}
        </main>
      </div>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState(() =>
    getLS('isLoggedIn', false) ? 'dashboard' : 'login'
  );

  if (view === 'login') return <Login onNav={setView} />;
  if (view === 'signup') return <Signup onNav={setView} />;
  if (view === 'dashboard') return <DashboardShell onLogout={() => setView('login')} />;
  return null;
}