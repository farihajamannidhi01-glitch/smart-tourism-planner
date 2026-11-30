import React from 'react';
import { Download, BarChart2 } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MONTHLY_REVENUE } from '../data/mockData';

const ReportsPage = () => {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Analytics & Reports</h1>
          <p className="page-subtitle">Revenue, booking trends, and financial reports</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={() => alert('PDF Generated!')}><Download size={14} /> Download PDF</button>
          <button className="btn btn-primary" onClick={() => alert('Excel Generated!')}><Download size={14} /> Export Excel</button>
        </div>
      </div>

      <div className="chart-card mb-6">
        <div className="chart-card-header">
          <h3 className="chart-title">Annual Revenue Growth</h3>
        </div>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={MONTHLY_REVENUE}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="month" tick={{ fill: 'var(--text-3)' }} />
            <YAxis tick={{ fill: 'var(--text-3)' }} />
            <Tooltip />
            <Area type="monotone" dataKey="revenue" stroke="#6366F1" fill="#6366F120" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {[
          { title: 'Revenue Report', desc: 'Detailed breakdown of income by packages and guides' },
          { title: 'Booking Report', desc: 'Monthly booking counts, cancellations, and status' },
          { title: 'Guide Salary Report', desc: 'Payroll, commission and tour counts per guide' },
          { title: 'Customer Growth', desc: 'Acquisition metrics and retention stats' },
        ].map((r, i) => (
          <div key={i} className="card">
            <BarChart2 size={24} color="var(--primary)" style={{ marginBottom: '0.75rem' }} />
            <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.3rem' }}>{r.title}</h3>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: '1rem' }}>{r.desc}</p>
            <button className="btn btn-secondary btn-sm" onClick={() => alert(`Downloading ${r.title}`)}><Download size={13} /> Export CSV</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;
