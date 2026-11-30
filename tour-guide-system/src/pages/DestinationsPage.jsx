import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, MapPin, Download } from 'lucide-react';
import { DESTINATIONS } from '../data/mockData';

const DestinationsPage = () => {
  const [data, setData] = useState(DESTINATIONS);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const filtered = data.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <div><h1 className="page-title">Destinations</h1><p className="page-subtitle">{filtered.length} destinations</p></div>
        <div className="page-actions">
          <button className="btn btn-secondary"><Download size={14} /> Export</button>
          <button className="btn btn-primary" onClick={() => { setEditItem(null); setShowForm(true); }}><Plus size={14} /> Add Destination</button>
        </div>
      </div>
      <div className="toolbar">
        <div className="search-input"><Search size={14} color="var(--text-3)" /><input placeholder="Search destinations..." value={search} onChange={e => setSearch(e.target.value)} /></div>
        <select className="filter-select"><option>All Divisions</option><option>Dhaka</option><option>Chattogram</option><option>Sylhet</option><option>Khulna</option><option>Rajshahi</option><option>Barishal</option></select>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem' }}>
        {filtered.map(d => (
          <div key={d.id} className="card" style={{ overflow: 'hidden', padding: 0 }}>
            <img src={d.image} alt={d.name} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
            <div style={{ padding: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1rem', fontWeight: 700 }}>{d.name}</h3>
                <span className={`badge badge-${d.status === 'Active' ? 'success' : 'danger'}`}>{d.status}</span>
              </div>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-3)', display: 'flex', alignItems: 'center', gap: 4 }}><MapPin size={13} /> {d.division}, {d.country}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.75rem', fontSize: '0.82rem', color: 'var(--text-2)' }}>
                <span>📦 {d.packages} packages</span><span>👥 {d.visitors.toLocaleString()} visitors</span>
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: '0.75rem' }}>
                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => { setEditItem(d); setShowForm(true); }}><Edit2 size={13} /></button>
                <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => setData(data.filter(x => x.id !== d.id))}><Trash2 size={13} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-header"><h3 className="modal-title">{editItem ? 'Edit' : 'Add'} Destination</h3><button className="modal-close" onClick={() => setShowForm(false)}>✕</button></div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Name</label><input className="form-control" defaultValue={editItem?.name} placeholder="Destination name" /></div>
              <div className="form-row form-row-2">
                <div className="form-group"><label className="form-label">Division</label><select className="form-control"><option>Dhaka</option><option>Chattogram</option><option>Sylhet</option><option>Khulna</option><option>Rajshahi</option><option>Barishal</option></select></div>
                <div className="form-group"><label className="form-label">Status</label><select className="form-control"><option>Active</option><option>Inactive</option></select></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-control" placeholder="Description..." rows={3} /></div>
              <div className="form-group"><label className="form-label">Image</label><div className="file-upload"><p style={{ color: 'var(--text-3)', fontSize: '0.85rem' }}>📁 Upload image</p></div></div>
            </div>
            <div className="modal-footer"><button className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button><button className="btn btn-primary" onClick={() => setShowForm(false)}>Save</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DestinationsPage;
