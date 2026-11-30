import React, { useState } from 'react';
import { Search, Bell, Mail, Settings, Sun, Moon, Menu, X, ChevronDown, Globe, Landmark, CalendarRange } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useNavigate, Link } from 'react-router-dom';
import { NOTIFICATIONS_DATA } from '../../data/mockData';
import CurrencyConverterModal from '../CurrencyConverterModal';
import ItineraryPlannerModal from '../ItineraryPlannerModal';

const Navbar = ({ onMobileToggle }) => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { lang, setLang, t } = useLanguage();
  const navigate = useNavigate();
  const [profileOpen, setProfileOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [currencyOpen, setCurrencyOpen] = useState(false);
  const [itineraryOpen, setItineraryOpen] = useState(false);

  const unread = NOTIFICATIONS_DATA.filter(n => !n.read).length;

  return (
    <nav className="navbar">
      {/* Mobile Toggle */}
      <button className="navbar-btn" onClick={onMobileToggle} style={{ flexShrink: 0 }}>
        <Menu size={18} />
      </button>

      {/* Search */}
      <div className="navbar-search">
        <Search size={15} color="var(--text-3)" />
        <input placeholder="Search packages, bookings, guides..." />
      </div>

      {/* Actions */}
      <div className="navbar-actions" style={{ gap: '0.65rem' }}>
        {/* Language Switcher Dual Buttons */}
        <div style={{ display: 'flex', background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 'var(--r)', padding: '2px' }}>
          <button
            onClick={() => setLang('en')}
            style={{
              padding: '0.25rem 0.6rem',
              borderRadius: 'var(--r-sm)',
              border: 'none',
              background: lang === 'en' ? 'var(--primary)' : 'transparent',
              color: lang === 'en' ? '#fff' : 'var(--text-3)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'var(--t)',
            }}
          >
            English
          </button>
          <button
            onClick={() => setLang('bn')}
            style={{
              padding: '0.25rem 0.6rem',
              borderRadius: 'var(--r-sm)',
              border: 'none',
              background: lang === 'bn' ? 'var(--primary)' : 'transparent',
              color: lang === 'bn' ? '#fff' : 'var(--text-3)',
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'var(--t)',
            }}
          >
            বাংলা
          </button>
        </div>

        {/* Currency Converter Trigger */}
        <button className="btn btn-secondary btn-sm" onClick={() => setCurrencyOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }} title={t('currencyConverter')}>
          <Landmark size={14} />
          <span style={{ fontSize: '0.8rem' }}>৳ $ €</span>
        </button>

        {/* Itinerary Planner Trigger */}
        <button className="btn btn-primary btn-sm" onClick={() => setItineraryOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
          <CalendarRange size={14} />
          <span style={{ fontSize: '0.8rem' }}>Plan Day</span>
        </button>

        {/* Theme Toggle */}
        <button className="navbar-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Notifications */}
        <div style={{ position: 'relative' }}>
          <button className="navbar-btn" onClick={() => { setNotifOpen(!notifOpen); setProfileOpen(false); }}>
            <Bell size={16} />
            {unread > 0 && <span className="navbar-btn-badge">{unread}</span>}
          </button>
          {notifOpen && (
            <>
              <div style={{ position: 'fixed', inset: 0, zIndex: 200 }} onClick={() => setNotifOpen(false)} />
              <div style={{
                position: 'absolute', top: 'calc(100% + 8px)', right: 0,
                width: 320, background: 'var(--bg-2)', border: '1px solid var(--border-2)',
                borderRadius: 'var(--r-lg)', boxShadow: 'var(--shadow-lg)', zIndex: 300,
                overflow: 'hidden',
              }}>
                <div style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Notifications</span>
                  <span className="badge badge-danger">{unread} new</span>
                </div>
                {NOTIFICATIONS_DATA.map(n => (
                  <div key={n.id} style={{
                    padding: '0.9rem 1.25rem', borderBottom: '1px solid var(--border)',
                    background: n.read ? 'transparent' : 'rgba(99,102,241,0.05)',
                    cursor: 'pointer', transition: 'var(--t)',
                  }}>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                      <div style={{ fontSize: '1.2rem', flexShrink: 0 }}>
                        {n.type === 'booking' ? '📋' : n.type === 'payment' ? '💳' : n.type === 'review' ? '⭐' : n.type === 'guide' ? '🧭' : '🔔'}
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text)' }}>{n.title}</p>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{n.message}</p>
                        <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', marginTop: 4 }}>{n.time}</p>
                      </div>
                      {!n.read && <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--primary)', flexShrink: 0, marginTop: 4 }} />}
                    </div>
                  </div>
                ))}
                <Link to="/notifications" style={{ display: 'block', textAlign: 'center', padding: '0.85rem', color: 'var(--primary)', fontSize: '0.82rem', fontWeight: 600, textDecoration: 'none' }} onClick={() => setNotifOpen(false)}>
                  View all notifications
                </Link>
              </div>
            </>
          )}
        </div>

        {/* Messages */}
        <button className="navbar-btn" title="Messages">
          <Mail size={16} />
          <span className="navbar-btn-badge">5</span>
        </button>

        {/* Profile */}
        <div style={{ position: 'relative' }}>
          <button className="user-menu" onClick={() => { setProfileOpen(!profileOpen); setNotifOpen(false); }}>
            <div className="user-avatar">{user?.avatar || user?.name?.charAt(0) || 'A'}</div>
            <div className="user-info" style={{ display: 'flex', flexDirection: 'column' }}>
              <span className="user-name">{user?.name}</span>
              <span className="user-role">{user?.role}</span>
            </div>
            <ChevronDown size={14} color="var(--text-3)" />
          </button>
          {profileOpen && (
            <>
              <div style={{ position: 'fixed', inset: 0, zIndex: 200 }} onClick={() => setProfileOpen(false)} />
              <div className="dropdown-menu" style={{ zIndex: 300, minWidth: 180 }}>
                <div style={{ padding: '0.75rem', borderBottom: '1px solid var(--border)', marginBottom: '0.3rem' }}>
                  <p style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text)' }}>{user?.name}</p>
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{user?.email}</p>
                  <span className="badge badge-primary" style={{ marginTop: 4 }}>{user?.role}</span>
                </div>
                <Link to="/settings" className="dropdown-item" onClick={() => setProfileOpen(false)}>
                  <Settings size={14} /> Profile Settings
                </Link>
                <div className="dropdown-divider" />
                <button className="dropdown-item danger" onClick={() => { logout(); navigate('/login'); }}>
                  <span>🚪</span> Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Currency Converter Modal */}
      <CurrencyConverterModal isOpen={currencyOpen} onClose={() => setCurrencyOpen(false)} />

      {/* Itinerary Planner Modal */}
      <ItineraryPlannerModal isOpen={itineraryOpen} onClose={() => setItineraryOpen(false)} />
    </nav>
  );
};

export default Navbar;
