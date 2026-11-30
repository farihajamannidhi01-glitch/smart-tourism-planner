import React, { useState } from 'react';
import { Search, Trash2, Download, Eye } from 'lucide-react';
import { CUSTOMERS } from '../data/mockData';

const CustomersPage = () => {
  const [data, setData] = useState(CUSTOMERS);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const perPage = 10;
  const filtered = data.filter(c => c.name.toLowerCase().includes(search.toLowerCase()) || c.email.toLowerCase().includes(search.toLowerCase()));
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Customers</h1><p className="page-subtitle">{filtered.length} customers registered</p></div>
        <div className="page-actions"><button className="btn btn-secondary" onClick={() => alert('Exported!')}><Download size={14} /> Export</button></div>
      </div>
      <div className="toolbar">
        <div className="search-input"><Search size={14} color="var(--text-3)" /><input placeholder="Search customers..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} /></div>
        <select className="filter-select"><option>All Status</option><option>Active</option><option>Blocked</option></select>
      </div>
      <div className="table-wrapper mb-4">
        <table className="table">
          <thead><tr><th>Customer</th><th>Email</th><th>Phone</th><th>Bookings</th><th>Total Spent</th><th>Status</th><th>Joined</th><th>Actions</th></tr></thead>
          <tbody>
            {paginated.map(c => (
              <tr key={c.id}>
                <td><div className="user-row"><div className="avatar avatar-sm">{c.name.charAt(0)}</div><div className="user-row-info"><div className="name">{c.name}</div></div></div></td>
                <td>{c.email}</td><td>{c.phone}</td>
                <td style={{ fontWeight: 600 }}>{c.totalBookings}</td>
                <td style={{ fontWeight: 700, color: 'var(--success)' }}>৳{c.totalSpent.toLocaleString()}</td>
                <td><span className={`badge badge-${c.status === 'Active' ? 'success' : 'danger'}`}>{c.status}</span></td>
                <td style={{ fontSize: '0.82rem', color: 'var(--text-3)' }}>{c.joinDate}</td>
                <td><div style={{ display: 'flex', gap: 4 }}><button className="btn btn-ghost btn-icon btn-sm"><Eye size={13} /></button><button className="btn btn-ghost btn-icon btn-sm" style={{ color: 'var(--danger)' }} onClick={() => setData(data.filter(x => x.id !== c.id))}><Trash2 size={13} /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && <div className="pagination">{Array.from({ length: totalPages }, (_, i) => <button key={i} className={`page-btn ${page === i+1 ? 'active' : ''}`} onClick={() => setPage(i+1)}>{i+1}</button>)}</div>}
    </div>
  );
};

export default CustomersPage;
