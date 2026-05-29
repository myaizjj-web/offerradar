import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Target, Search, FileText, Briefcase, Settings, UserCircle } from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside style={styles.sidebar}>
      <div style={{ ...styles.logoContainer, cursor: 'pointer' }} onClick={() => navigate('/')}>
        <Target color="var(--accent-agent)" size={32} />
        <h1 style={styles.logoText}>OfferRadar</h1>
      </div>
      
      <nav style={styles.nav}>
        <NavItem 
          icon={<Search size={20} />} 
          label="Agent Dashboard" 
          active={location.pathname === '/' || location.pathname.startsWith('/tutor')} 
          onClick={() => navigate('/')}
        />
        <NavItem 
          icon={<FileText size={20} />} 
          label="My CV & Profile" 
          active={location.pathname === '/profile'}
          onClick={() => navigate('/profile')}
        />
        <NavItem 
          icon={<Briefcase size={20} />} 
          label="Saved Intel" 
          active={location.pathname === '/saved'}
          onClick={() => {}}
        />
        <NavItem 
          icon={<Settings size={20} />} 
          label="Parameters" 
          active={location.pathname === '/settings'}
          onClick={() => {}}
        />
      </nav>

      <div style={styles.userProfile}>
        <UserCircle size={24} color="var(--text-secondary)" />
        <div style={styles.userInfo}>
          <span style={styles.userName}>Agent 47</span>
          <span style={styles.userStatus}>Status: Active Job Hunt</span>
        </div>
      </div>
    </aside>
  );
};

const NavItem = ({ icon, label, active, onClick }) => (
  <button 
    onClick={onClick}
    style={{
      ...styles.navItem,
      backgroundColor: active ? 'var(--accent-agent-glow)' : 'transparent',
      color: active ? 'var(--accent-agent)' : 'var(--text-secondary)',
      borderRight: active ? '3px solid var(--accent-agent)' : '3px solid transparent'
    }}>
    {icon}
    <span>{label}</span>
  </button>
);

const styles = {
  sidebar: {
    width: '260px',
    height: '100vh',
    backgroundColor: 'var(--bg-panel)',
    borderRight: '1px solid var(--border-light)',
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem 0',
  },
  logoContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '0 1.5rem',
    marginBottom: '2.5rem',
  },
  logoText: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    margin: 0,
    letterSpacing: '-0.5px'
  },
  nav: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
    flex: 1,
  },
  navItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '0.875rem 1.5rem',
    fontSize: '1rem',
    fontWeight: '500',
    transition: 'all 0.2s ease',
    textAlign: 'left',
    width: '100%',
    cursor: 'pointer'
  },
  userProfile: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
    padding: '1rem 1.5rem',
    borderTop: '1px solid var(--border-light)',
    marginTop: 'auto',
  },
  userInfo: {
    display: 'flex',
    flexDirection: 'column',
  },
  userName: {
    fontSize: '0.875rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  userStatus: {
    fontSize: '0.75rem',
    color: 'var(--accent-agent)',
  }
};

export default Sidebar;
