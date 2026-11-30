import React, { useState } from 'react';
import { Search, Star, Check, X, Trash2 } from 'lucide-react';
import { REVIEWS } from '../data/mockData';

const ReviewsPage = () => {
  const [data, setData] = useState(REVIEWS);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');

  const filtered = data.filter(r =>
    (search === '' || r.customer.toLowerCase().includes(search.toLowerCase()) || r.package.toLowerCase().includes(search.toLowerCase())) &&
    (filterStatus === 'All' || r.status === filterStatus)
  );

  const updateStatus = (id, status) => setData(data.map(r => r.id === id ? { ...r, status } : r));
  const handleDelete = (id) => setData(data.filter(r => r.id !== id));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Reviews & Ratings</h1>
          <p className="page-subtitle">Manage customer reviews and feedback</p>
        </div>
      </div>
      <div className="toolbar">
        <div className="search-input">
          <Search size={14} color="var(--text-3)" />
          <input placeholder="Search reviews..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['All', 'Published', 'Pending', 'Rejected'].map(s => (
          <button key={s} className={`btn btn-sm ${filterStatus === s ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setFilterStatus(s)}>{s}</button>
        ))}
      </div>
      <div className="table-wrapper">
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Package</th>
              <th>Rating</th>
              <th>Comment</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(r => (
              <tr key={r.id}>
                <td>
                  <div className="user-row">
                    <img src={r.photo} alt="" className="avatar avatar-sm" />
                    <span style={{ fontWeight: 600 }}>{r.customer}</span>
                  </div>
                </td>
                <td style={{ fontSize: '0.85rem' }}>{r.package}</td>
                <td>
                  <div className="stars">
                    {'⭐'.repeat(r.rating)}
                  </div>
                </td>
                <td style={{ maxWidth: 300, fontSize: '0.85rem', color: 'var(--text-2)' }}>{r.comment}</td>
                <td>
                  <span className={`badge badge-${r.status === 'Published' ? 'success' : r.status === 'Pending' ? 'warning' : 'danger'}`}>
                    {r.status}
                  </span>
                </td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>{r.date}</td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {r.status === 'Pending' && (
                      <>
                        <button className="btn btn-success btn-sm btn-icon" onClick={() => updateStatus(r.id, 'Published')}><Check size={13} /></button>
                        <button className="btn btn-danger btn-sm btn-icon" onClick={() => updateStatus(r.id, 'Rejected')}><X size={13} /></button>
                      </>
                    )}
                    <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(r.id)}><Trash2 size={13} /></button>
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

export default ReviewsPage;
