import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const isActive = (path) => {
        if (path === '/dashboard') {
            return ['/dashboard', '/tourist/dashboard', '/admin/dashboard'].includes(location.pathname);
        }
        return location.pathname === path;
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Destinations', path: '/destinations' },
        { name: 'Packages', path: '/packages' },
        { name: 'Local Shops', path: '/local-shops' },
        { name: 'Hotels', path: '/hotels' },
        { name: 'Tour Groups', path: '/tour-groups' },
        { name: '✨ AI Planner', path: '/ai-planner' },
        { name: 'Trip Planner', path: '/trip-planner' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-inner">
                {/* Logo */}
                <Link to="/" className="navbar-brand">
                    <span>Smart</span>Tourists
                </Link>

                {/* Desktop Nav Links */}
                <div className="navbar-links">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`navbar-link ${isActive(link.path) ? 'active' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Right Side: Auth / Profile */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    {user ? (
                        <>
                            {/* Admin Panel Button */}
                            {user.role === 'admin' && (
                                <Link
                                    to="/admin/dashboard"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.4rem',
                                        padding: '0.5rem 1rem',
                                        background: 'linear-gradient(135deg, #F59E0B, #D97706)',
                                        color: '#0A0F1E',
                                        borderRadius: '8px',
                                        fontWeight: '700',
                                        fontSize: '0.85rem',
                                        textDecoration: 'none',
                                        whiteSpace: 'nowrap',
                                        boxShadow: '0 4px 15px rgba(245,158,11,0.3)',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    ⚙️ Admin Panel
                                </Link>
                            )}

                            {/* Profile Dropdown */}
                            <div style={{ position: 'relative' }}>
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        background: 'rgba(255,255,255,0.07)',
                                        border: '1px solid rgba(255,255,255,0.12)',
                                        borderRadius: '50px',
                                        padding: '0.4rem 0.9rem 0.4rem 0.4rem',
                                        cursor: 'pointer',
                                        color: 'var(--white)',
                                        transition: 'all 0.2s ease',
                                    }}
                                >
                                    <span style={{
                                        width: '30px', height: '30px',
                                        borderRadius: '50%',
                                        background: 'linear-gradient(135deg, #14B8A6, #0D9488)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        fontWeight: '700', fontSize: '0.85rem', color: '#0A0F1E',
                                        flexShrink: 0,
                                    }}>
                                        {user.name.charAt(0).toUpperCase()}
                                    </span>
                                    <span style={{ fontSize: '0.9rem', fontWeight: '500', maxWidth: '100px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {user.name}
                                    </span>
                                    <span style={{ fontSize: '0.7rem', opacity: 0.7 }}>▼</span>
                                </button>

                                <AnimatePresence>
                                    {dropdownOpen && (
                                        <>
                                            <div
                                                style={{ position: 'fixed', inset: 0, zIndex: 40 }}
                                                onClick={() => setDropdownOpen(false)}
                                            />
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                                transition={{ duration: 0.15 }}
                                                style={{
                                                    position: 'absolute',
                                                    top: 'calc(100% + 10px)',
                                                    right: 0,
                                                    minWidth: '180px',
                                                    background: 'rgba(15,23,41,0.97)',
                                                    backdropFilter: 'blur(20px)',
                                                    border: '1px solid rgba(255,255,255,0.12)',
                                                    borderRadius: '12px',
                                                    padding: '0.5rem',
                                                    zIndex: 50,
                                                    boxShadow: '0 20px 50px rgba(0,0,0,0.5)',
                                                }}
                                            >
                                                <div style={{ padding: '0.6rem 0.9rem', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '0.4rem' }}>
                                                    <p style={{ fontWeight: '600', color: 'var(--white)', fontSize: '0.9rem' }}>{user.name}</p>
                                                    <p style={{ color: 'var(--teal)', fontSize: '0.75rem', marginTop: '2px' }}>
                                                        {user.role === 'admin' ? '⚙️ Admin' : '🧭 Explorer'}
                                                    </p>
                                                </div>
                                                <Link
                                                    to={user.role === 'admin' ? '/admin/dashboard' : '/tourist/dashboard'}
                                                    style={{
                                                        display: 'block', padding: '0.55rem 0.9rem',
                                                        color: 'var(--gray-300)', textDecoration: 'none',
                                                        borderRadius: '8px', fontSize: '0.88rem',
                                                        transition: 'all 0.15s ease',
                                                    }}
                                                    onClick={() => setDropdownOpen(false)}
                                                    onMouseEnter={e => e.target.style.background = 'rgba(20,184,166,0.1)'}
                                                    onMouseLeave={e => e.target.style.background = 'transparent'}
                                                >
                                                    📊 Dashboard
                                                </Link>
                                                <button
                                                    onClick={handleLogout}
                                                    style={{
                                                        display: 'block', width: '100%',
                                                        padding: '0.55rem 0.9rem', textAlign: 'left',
                                                        color: '#EF4444', background: 'none',
                                                        border: 'none', borderRadius: '8px',
                                                        fontSize: '0.88rem', cursor: 'pointer',
                                                        transition: 'all 0.15s ease',
                                                    }}
                                                    onMouseEnter={e => e.target.style.background = 'rgba(239,68,68,0.1)'}
                                                    onMouseLeave={e => e.target.style.background = 'none'}
                                                >
                                                    🚪 Logout
                                                </button>
                                            </motion.div>
                                        </>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Visible Logout Button */}
                            <button
                                onClick={handleLogout}
                                style={{
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: '0.35rem',
                                    padding: '0.45rem 1rem',
                                    background: 'rgba(239,68,68,0.12)',
                                    border: '1px solid rgba(239,68,68,0.3)',
                                    borderRadius: '8px',
                                    color: '#EF4444',
                                    fontWeight: '600',
                                    fontSize: '0.83rem',
                                    cursor: 'pointer',
                                    whiteSpace: 'nowrap',
                                    transition: 'all 0.2s ease',
                                    flexShrink: 0,
                                }}
                                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.22)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.5)'; }}
                                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.12)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.3)'; }}
                            >
                                🚪 Logout
                            </button>
                        </>
                    ) : (
                        <div className="auth-buttons">
                            <Link to="/login" className="btn btn-text">Login</Link>
                            <Link to="/register" className="btn btn-teal" style={{ width: 'auto' }}>Sign Up</Link>
                        </div>
                    )}

                    {/* Mobile Menu Toggle */}
                    <button
                        className="mobile-toggle"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        style={{
                            background: 'rgba(255,255,255,0.07)',
                            border: '1px solid rgba(255,255,255,0.12)',
                            borderRadius: '8px',
                            padding: '0.5rem 0.7rem',
                            color: 'var(--white)',
                            cursor: 'pointer',
                            fontSize: '1.1rem',
                        }}
                    >
                        ☰
                    </button>
                </div>
            </div>

            {/* Mobile Nav Drawer */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <div className="mobile-menu-overlay" onClick={() => setMobileMenuOpen(false)} />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'tween' }}
                            className="mobile-menu"
                        >
                            <button
                                className="close-mobile-menu"
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                ✕
                            </button>
                            <div className="mobile-menu-links">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.path}
                                        to={link.path}
                                        className={`mobile-link ${isActive(link.path) ? 'active' : ''}`}
                                        onClick={() => setMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <hr className="dropdown-divider" />
                                {user ? (
                                    <>
                                        <Link
                                            to={user.role === 'admin' ? '/admin/dashboard' : '/tourist/dashboard'}
                                            className="mobile-link"
                                            onClick={() => setMobileMenuOpen(false)}
                                        >
                                            Dashboard
                                        </Link>
                                        <button
                                            onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                                            className="mobile-link logout-btn"
                                        >
                                            Logout
                                        </button>
                                    </>
                                ) : (
                                    <div className="mobile-auth-actions">
                                        <Link to="/login" className="btn btn-glass w-full" onClick={() => setMobileMenuOpen(false)}>Login</Link>
                                        <Link to="/register" className="btn btn-teal w-full" onClick={() => setMobileMenuOpen(false)}>Sign Up</Link>
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
