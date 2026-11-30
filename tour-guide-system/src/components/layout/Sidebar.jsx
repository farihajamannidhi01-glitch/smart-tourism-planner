import React, { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, MapPin, Tag, Users, UserCheck,
  CalendarCheck, CreditCard, Star, Ticket, BookOpen, Image,
  BarChart3, Bell, Shield, UserCog, Settings, ClipboardList,
  HeadphonesIcon, LogOut, ChevronLeft, ChevronRight, Compass
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

import { useLanguage } from '../../contexts/LanguageContext';

const Sidebar = ({ collapsed, onToggle }) => {
  const { user, logout } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  const navSections = [
    {
      title: 'Main',
      items: [
        { to: '/', icon: LayoutDashboard, label: t('dashboard') },
      ]
    },
    {
      title: 'Tour Management',
      items: [
        { to: '/packages', icon: Package, label: t('tourPackages') },
        { to: '/destinations', icon: MapPin, label: t('destinations') },
        { to: '/categories', icon: Tag, label: t('categories') },
        { to: '/guides', icon: Compass, label: t('tourGuides') },
      ]
    },
    {
      title: 'Business',
      items: [
        { to: '/customers', icon: Users, label: t('customers') },
        { to: '/bookings', icon: CalendarCheck, label: t('bookings'), badge: 73 },
        { to: '/payments', icon: CreditCard, label: t('payments') },
        { to: '/reviews', icon: Star, label: t('reviews') },
        { to: '/coupons', icon: Ticket, label: t('coupons') },
      ]
    },
    {
      title: 'Content',
      items: [
        { to: '/blogs', icon: BookOpen, label: t('blogs') },
        { to: '/gallery', icon: Image, label: t('gallery') },
        { to: '/reports', icon: BarChart3, label: t('reports') },
      ]
    },
    {
      title: 'System',
      items: [
        { to: '/notifications', icon: Bell, label: t('notifications'), badge: 3 },
        { to: '/roles', icon: Shield, label: t('roles') },
        { to: '/users', icon: UserCog, label: t('users') },
        { to: '/settings', icon: Settings, label: t('settings') },
        { to: '/activity', icon: ClipboardList, label: t('activity') },
        { to: '/support', icon: HeadphonesIcon, label: t('support') },
      ]
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
      {/* Brand */}
      <div className="sidebar-brand">
        <div className="sidebar-brand-icon">🗺️</div>
        <div className="sidebar-brand-text">
          <h2>TourGuide</h2>
          <p>Management System</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="sidebar-nav">
        {navSections.map((section) => (
          <div key={section.title} className="sidebar-section">
            <div className="sidebar-section-title">{section.title}</div>
            {section.items.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) => `sidebar-item ${isActive ? 'active' : ''}`}
              >
                <item.icon size={18} className="sidebar-item-icon" />
                <span className="sidebar-item-text">{item.label}</span>
                {item.badge && <span className="sidebar-item-badge">{item.badge}</span>}
              </NavLink>
            ))}
          </div>
        ))}

        {/* Logout */}
        <div className="sidebar-section">
          <button onClick={handleLogout} className="sidebar-item" style={{ color: '#EF4444' }}>
            <LogOut size={18} className="sidebar-item-icon" />
            <span className="sidebar-item-text">Logout</span>
          </button>
        </div>
      </nav>

      {/* Toggle */}
      <div className="sidebar-toggle">
        <button className="sidebar-toggle-btn" onClick={onToggle}>
          {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
