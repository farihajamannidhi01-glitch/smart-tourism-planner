import React, { useState } from 'react';
import { Search, Download } from 'lucide-react';
import { PAYMENTS } from '../data/mockData';

const PaymentsPage = () => {
  const [search, setSearch] = useState('');
  const [filterMethod, setFilterMethod] = useState('All');
  const filtered = PAYMENTS.filter(p => (search === '' || p.id.toLowerCase().includes(search.toLowerCase()) || p.customer.toLowerCase().includes(search.toLowerCase())) && (filterMethod === 'All' || p.method === filterMethod));

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Payments</h1><p className="page-subtitle">{filtered.length} transactions</p></div>
        <button className="btn btn-secondary"><Download size={14} /> Export</button>
      </div>
      <div className="toolbar">
        <div className="search-input"><Search size={14} color="var(--text-3)" /><input placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        {['All', 'bKash', 'Nagad', 'Card', 'Bank Transfer', 'Cash'].map(m => (
          <button key={m} className={`btn btn-sm ${filterMethod === m ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setFilterMethod(m)}>{m}</button>
        ))}
      </div>
      <div className="table-wrapper">
        <table className="table">
          <thead><tr><th>Transaction ID</th><th>Booking</th><th>Customer</th><th>Amount</th><th>Method</th><th>Status</th><th>Date</th></tr></thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{p.id}</td>
                <td>{p.booking}</td>
                <td><div className="user-row"><div className="avatar avatar-sm">{p.customer.charAt(0)}</div><div className="user-row-info"><div className="name">{p.customer}</div></div></div></td>
                <td style={{ fontWeight: 700, color: 'var(--success)' }}>৳{p.amount.toLocaleString()}</td>
                <td><span className="badge badge-secondary">{p.method}</span></td>
                <td><span className={`badge badge-${p.status === 'Success' ? 'success' : p.status === 'Pending' ? 'warning' : p.status === 'Refunded' ? 'info' : 'danger'}`}>{p.status}</span></td>
                <td style={{ color: 'var(--text-3)', fontSize: '0.82rem' }}>{p.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentsPage;
