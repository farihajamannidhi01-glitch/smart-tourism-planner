import React, { useState } from 'react';
import { Plus, Ticket, Trash2, Edit2 } from 'lucide-react';
import { COUPONS } from '../data/mockData';

const CouponsPage = () => {
  const [data, setData] = useState(COUPONS);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const handleDelete = (id) => setData(data.filter(c => c.id !== id));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Promotions & Coupons</h1>
          <p className="page-subtitle">Manage discount codes and promotional offers</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditItem(null); setShowForm(true); }}><Plus size={14} /> Create Coupon</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {data.map(c => (
          <div key={c.id} className="card" style={{ padding: '1.25rem', position: 'relative', overflow: 'hidden' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <div style={{ width: 36, height: 36, borderRadius: 'var(--r)', background: 'rgba(245,158,11,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#F59E0B' }}>
                  <Ticket size={20} />
                </div>
                <div>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--primary-light)', letterSpacing: '0.05em' }}>{c.code}</h3>
                  <span className={`badge badge-${c.status === 'Active' ? 'success' : 'danger'}`}>{c.status}</span>
                </div>
              </div>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text)', marginBottom: '0.5rem' }}>
              {c.type === 'Percentage' ? `${c.discount}% OFF` : `৳${c.discount} OFF`}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-3)', marginBottom: '0.75rem' }}>
              Used: {c.used} / {c.limit} times • Expires: {c.expiry}
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'flex-end', gap: 6 }}>
              <button className="btn btn-ghost btn-sm btn-icon" onClick={() => { setEditItem(c); setShowForm(true); }}><Edit2 size={13} /></button>
              <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(c.id)}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editItem ? 'Edit Coupon' : 'Create Coupon'}</h3>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group">
                <label className="form-label">Coupon Code</label>
                <input className="form-control" defaultValue={editItem?.code} placeholder="e.g. SUMMER20" />
              </div>
              <div className="form-row form-row-2">
                <div className="form-group">
                  <label className="form-label">Discount Type</label>
                  <select className="form-control" defaultValue={editItem?.type || 'Percentage'}>
                    <option>Percentage</option>
                    <option>Flat Amount</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Discount Value</label>
                  <input className="form-control" type="number" defaultValue={editItem?.discount} placeholder="20" />
                </div>
              </div>
              <div className="form-row form-row-2">
                <div className="form-group">
                  <label className="form-label">Usage Limit</label>
                  <input className="form-control" type="number" defaultValue={editItem?.limit || 100} />
                </div>
                <div className="form-group">
                  <label className="form-label">Expiry Date</label>
                  <input className="form-control" type="date" defaultValue={editItem?.expiry} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowForm(false)}>Save Coupon</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CouponsPage;
