import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { ACTIVITIES } from '../data/mockData';

const ActivityPage = () => {
  const [search, setSearch] = useState('');
  const filtered = ACTIVITIES.filter(a => a.user.toLowerCase().includes(search.toLowerCase()) || a.action.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Activity Logs</h1>
          <p className="page-subtitle">Track system events and audit trail</p>
        </div>
      </div>

      <div className="toolbar">
        <div className="search-input">
          <Search size={14} color="var(--text-3)" />
          <input placeholder="Search audit logs..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr><th>User</th><th>Action</th><th>Module</th><th>IP Address</th><th>Date & Time</th></tr>
          </thead>
          <tbody>
            {filtered.map(a => (
              <tr key={a.id}>
                <td>
                  <div className="user-row">
                    <div className="avatar avatar-sm">{a.user.charAt(0)}</div>
                    <span style={{ fontWeight: 600 }}>{a.user}</span>
                  </div>
                </td>
                <td style={{ fontSize: '0.85rem' }}>{a.action}</td>
                <td><span className="badge badge-primary">{a.module}</span></td>
                <td style={{ fontFamily: 'monospace', fontSize: '0.8rem', color: 'var(--text-3)' }}>{a.ip}</td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>{a.date} at {a.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ActivityPage;
