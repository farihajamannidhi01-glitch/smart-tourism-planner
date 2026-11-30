import React, { useState } from 'react';
import { Plus, Search, Edit2, Trash2 } from 'lucide-react';

const UsersPage = () => {
  const [users, setUsers] = useState([
    { id: 1, name: 'Super Admin', email: 'admin@tourguide.com', role: 'Super Admin', status: 'Active' },
    { id: 2, name: 'Manager Ali', email: 'manager@tourguide.com', role: 'Manager', status: 'Active' },
    { id: 3, name: 'Guide Rahim', email: 'guide@tourguide.com', role: 'Tour Guide', status: 'Active' },
    { id: 4, name: 'Support Staff', email: 'support@tourguide.com', role: 'Manager', status: 'Active' },
  ]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Users</h1>
          <p className="page-subtitle">Manage system users and access permissions</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert('New User Modal')}><Plus size={14} /> Add User</button>
      </div>

      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr><th>Name</th><th>Email</th><th>Role</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td>
                  <div className="user-row">
                    <div className="avatar avatar-sm">{u.name.charAt(0)}</div>
                    <span style={{ fontWeight: 600 }}>{u.name}</span>
                  </div>
                </td>
                <td>{u.email}</td>
                <td><span className="badge badge-primary">{u.role}</span></td>
                <td><span className="badge badge-success">{u.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button className="btn btn-ghost btn-sm btn-icon"><Edit2 size={13} /></button>
                    <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => setUsers(users.filter(x => x.id !== u.id))}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersPage;
