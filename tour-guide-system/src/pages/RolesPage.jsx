import React from 'react';
import { Shield, Plus } from 'lucide-react';
import { ROLES } from '../data/mockData';

const RolesPage = () => {
  const modules = ['Dashboard', 'Packages', 'Bookings', 'Customers', 'Guides', 'Payments', 'Reports', 'Gallery', 'Blogs', 'Settings', 'Users', 'Roles'];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Role & Permissions (RBAC)</h1>
          <p className="page-subtitle">Configure module permissions for system roles</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert('Add Role Modal')}><Plus size={14} /> Add Role</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
        {ROLES.map(r => (
          <div key={r.id} className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem' }}>
            <div style={{ width: 40, height: 40, borderRadius: 'var(--r)', background: `${r.color}20`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: r.color }}>
              <Shield size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{r.name}</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>{r.users} users assigned</p>
            </div>
          </div>
        ))}
      </div>

      <div className="table-wrapper">
        <table className="table permission-table">
          <thead>
            <tr>
              <th>Module</th>
              <th>View</th>
              <th>Create</th>
              <th>Edit</th>
              <th>Delete</th>
              <th>Approve</th>
              <th>Export</th>
            </tr>
          </thead>
          <tbody>
            {modules.map(mod => (
              <tr key={mod}>
                <td style={{ fontWeight: 600 }}>{mod}</td>
                {['view', 'create', 'edit', 'delete', 'approve', 'export'].map(perm => (
                  <td key={perm}>
                    <input type="checkbox" className="checkbox" defaultChecked />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RolesPage;
