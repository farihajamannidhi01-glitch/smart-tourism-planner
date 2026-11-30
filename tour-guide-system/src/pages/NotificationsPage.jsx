import React, { useState } from 'react';
import { Bell, Check } from 'lucide-react';
import { NOTIFICATIONS_DATA } from '../data/mockData';

const NotificationsPage = () => {
  const [list, setList] = useState(NOTIFICATIONS_DATA);

  const markAllRead = () => setList(list.map(n => ({ ...n, read: true })));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Notifications</h1>
          <p className="page-subtitle">Real-time alerts and system logs</p>
        </div>
        <button className="btn btn-secondary" onClick={markAllRead}><Check size={14} /> Mark All as Read</button>
      </div>

      <div className="card" style={{ padding: 0 }}>
        {list.map(n => (
          <div key={n.id} style={{ padding: '1rem 1.25rem', borderBottom: '1px solid var(--border)', background: n.read ? 'transparent' : 'rgba(99,102,241,0.05)', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
            <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'var(--card-hover)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.1rem' }}>
              {n.type === 'booking' ? '📋' : n.type === 'payment' ? '💳' : '🔔'}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 2 }}>
                <h4 style={{ fontSize: '0.9rem', fontWeight: 600 }}>{n.title}</h4>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{n.time}</span>
              </div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-2)' }}>{n.message}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
