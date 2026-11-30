import React, { useState } from 'react';
import { Search, Plus, Check, X, Eye, Download } from 'lucide-react';
import { BOOKINGS } from '../data/mockData';

const BookingsPage = () => {
  const [data, setData] = useState(BOOKINGS);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [page, setPage] = useState(1);
  const perPage = 8;
  const filtered = data.filter(b => (search === '' || b.id.toLowerCase().includes(search.toLowerCase()) || b.customer.toLowerCase().includes(search.toLowerCase())) && (filterStatus === 'All' || b.status === filterStatus));
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const updateStatus = (id, status) => setData(data.map(b => b.id === id ? { ...b, status } : b));

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Bookings</h1><p className="page-subtitle">{filtered.length} bookings found</p></div>
        <div className="page-actions"><button className="btn btn-secondary"><Download size={14} /> Export</button><button className="btn btn-primary"><Plus size={14} /> New Booking</button></div>
      </div>
      <div className="toolbar">
        <div className="search-input"><Search size={14} color="var(--text-3)" /><input placeholder="Search bookings..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} /></div>
        {['All', 'Pending', 'Confirmed', 'Completed', 'Cancelled'].map(s => (
          <button key={s} className={`btn btn-sm ${filterStatus === s ? 'btn-primary' : 'btn-ghost'}`} onClick={() => { setFilterStatus(s); setPage(1); }}>{s}</button>
        ))}
      </div>
      <div className="table-wrapper mb-4">
        <table className="table">
          <thead><tr><th>Booking ID</th><th>Customer</th><th>Package</th><th>Guide</th><th>Amount</th><th>Status</th><th>Payment</th><th>Date</th><th>Actions</th></tr></thead>
          <tbody>
            {paginated.map(b => (
              <tr key={b.id}>
                <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{b.id}</td>
                <td><div className="user-row"><div className="avatar avatar-sm">{b.customer.charAt(0)}</div><div className="user-row-info"><div className="name">{b.customer}</div><div className="sub">{b.people} people</div></div></div></td>
                <td style={{ maxWidth: 150, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{b.package}</td>
                <td>{b.guide}</td>
                <td style={{ fontWeight: 700, color: 'var(--warning)' }}>৳{b.amount.toLocaleString()}</td>
                <td><span className={`badge badge-${b.status === 'Completed' ? 'success' : b.status === 'Pending' ? 'warning' : b.status === 'Confirmed' ? 'info' : 'danger'}`}>{b.status}</span></td>
                <td><span className={`badge badge-${b.paymentStatus === 'Paid' ? 'success' : b.paymentStatus === 'Pending' ? 'warning' : 'danger'}`}>{b.paymentStatus}</span></td>
                <td style={{ fontSize: '0.82rem', color: 'var(--text-3)' }}>{b.startDate}</td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    {b.status === 'Pending' && <><button className="btn btn-success btn-sm btn-icon" title="Approve" onClick={() => updateStatus(b.id, 'Confirmed')}><Check size={13} /></button><button className="btn btn-danger btn-sm btn-icon" title="Reject" onClick={() => updateStatus(b.id, 'Cancelled')}><X size={13} /></button></>}
                    <button className="btn btn-ghost btn-sm btn-icon"><Eye size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {totalPages > 1 && <div className="pagination"><button className="page-btn" disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button>{Array.from({ length: totalPages }, (_, i) => <button key={i} className={`page-btn ${page === i + 1 ? 'active' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>)}<button className="page-btn" disabled={page === totalPages} onClick={() => setPage(page + 1)}>›</button></div>}
    </div>
  );
};

export default BookingsPage;
