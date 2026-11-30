import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, Star, Phone, Mail, Download } from 'lucide-react';
import { GUIDES } from '../data/mockData';

const GuidesPage = () => {
  const [data, setData] = useState(GUIDES);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const filtered = data.filter(g => g.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Tour Guides</h1><p className="page-subtitle">{filtered.length} guides registered</p></div>
        <div className="page-actions">
          <button className="btn btn-secondary"><Download size={14} /> Export</button>
          <button className="btn btn-primary" onClick={() => { setEditItem(null); setShowForm(true); }}><Plus size={14} /> Add Guide</button>
        </div>
      </div>
      <div className="toolbar">
        <div className="search-input"><Search size={14} color="var(--text-3)" /><input placeholder="Search guides..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="filter-select"><option>All Status</option><option>Active</option><option>Inactive</option></select>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {filtered.map(g => (
          <div key={g.id} className="card" style={{ padding: '1.25rem' }}>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
              <img src={g.photo} alt={g.name} style={{ width: 56, height: 56, borderRadius: '50%', objectFit: 'cover' }} />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{g.name}</h3>
                  <span className={`badge badge-${g.status === 'Active' ? 'success' : 'danger'}`}>{g.status}</span>
                </div>
                <p style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>{g.experience} experience</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                  <Star size={12} color="#F59E0B" fill="#F59E0B" /> <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{g.rating}</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>• {g.tours} tours</span>
                </div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              {g.skills.map(s => <span key={s} className="badge badge-secondary">{s}</span>)}
            </div>
            <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: '0.75rem' }}>
              {g.languages.map(l => <span key={l} className="badge badge-cyan">{l}</span>)}
            </div>
            <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--success)' }}>৳{g.salary.toLocaleString()}/mo</span>
              <div style={{ display: 'flex', gap: 4 }}>
                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setViewItem(g)}><Eye size={13} /></button>
                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => { setEditItem(g); setShowForm(true); }}><Edit2 size={13} /></button>
                <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => setData(data.filter(x => x.id !== g.id))}><Trash2 size={13} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {viewItem && (
        <div className="modal-overlay" onClick={() => setViewItem(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3 className="modal-title">Guide Profile</h3><button className="modal-close" onClick={() => setViewItem(null)}>✕</button></div>
            <div className="modal-body" style={{ textAlign: 'center' }}>
              <img src={viewItem.photo} alt="" style={{ width: 80, height: 80, borderRadius: '50%', marginBottom: '1rem' }} />
              <h3 style={{ fontWeight: 700, marginBottom: 4 }}>{viewItem.name}</h3>
              <p style={{ color: 'var(--text-3)', fontSize: '0.85rem' }}>{viewItem.experience} experience • ⭐ {viewItem.rating}</p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '1rem' }}>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}><Phone size={13} /> {viewItem.phone}</span>
                <span style={{ fontSize: '0.82rem', color: 'var(--text-2)' }}><Mail size={13} /> {viewItem.email}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 4, marginTop: '1rem', flexWrap: 'wrap' }}>
                {viewItem.skills.map(s => <span key={s} className="badge badge-primary">{s}</span>)}
                {viewItem.languages.map(l => <span key={l} className="badge badge-cyan">{l}</span>)}
              </div>
            </div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setViewItem(null)}>Close</button></div>
          </div>
        </div>
      )}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3 className="modal-title">{editItem ? 'Edit' : 'Add'} Guide</h3><button className="modal-close" onClick={() => setShowForm(false)}>✕</button></div>
            <div className="modal-body">
              <div className="form-row form-row-2">
                <div className="form-group"><label className="form-label">Full Name</label><input className="form-control" defaultValue={editItem?.name} /></div>
                <div className="form-group"><label className="form-label">Email</label><input className="form-control" defaultValue={editItem?.email} /></div>
              </div>
              <div className="form-row form-row-3">
                <div className="form-group"><label className="form-label">Phone</label><input className="form-control" defaultValue={editItem?.phone} /></div>
                <div className="form-group"><label className="form-label">Salary</label><input className="form-control" type="number" defaultValue={editItem?.salary} /></div>
                <div className="form-group"><label className="form-label">Status</label><select className="form-control"><option>Active</option><option>Inactive</option></select></div>
              </div>
              <div className="form-group"><label className="form-label">Photo</label><div className="file-upload"><p style={{ color: 'var(--text-3)', fontSize: '0.85rem' }}>📁 Upload photo</p></div></div>
            </div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button><button className="btn btn-primary" onClick={() => setShowForm(false)}>Save</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GuidesPage;
