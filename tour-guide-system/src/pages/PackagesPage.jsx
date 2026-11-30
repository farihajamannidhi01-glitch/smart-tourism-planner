import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Eye, Copy, Download, Filter, MoreVertical } from 'lucide-react';
import { PACKAGES } from '../data/mockData';

const PackagesPage = () => {
  const [data, setData] = useState(PACKAGES);
  const [search, setSearch] = useState('');
  const [filterCat, setFilterCat] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [page, setPage] = useState(1);
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [selected, setSelected] = useState([]);
  const perPage = 8;

  const filtered = data.filter(p =>
    (search === '' || p.name.toLowerCase().includes(search.toLowerCase()) || p.destination.toLowerCase().includes(search.toLowerCase())) &&
    (filterCat === 'All' || p.category === filterCat) &&
    (filterStatus === 'All' || p.status === filterStatus)
  );
  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const handleDelete = (id) => { if (confirm('Delete this package?')) setData(data.filter(p => p.id !== id)); };
  const handleBulkDelete = () => { if (confirm(`Delete ${selected.length} items?`)) { setData(data.filter(p => !selected.includes(p.id))); setSelected([]); } };
  const handleDuplicate = (pkg) => { const dup = { ...pkg, id: Date.now(), name: pkg.name + ' (Copy)', status: 'Draft' }; setData([dup, ...data]); };
  const toggleSelect = (id) => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id]);
  const toggleAll = () => setSelected(selected.length === paginated.length ? [] : paginated.map(p => p.id));

  const categories = ['All', ...new Set(PACKAGES.map(p => p.category))];
  const statuses = ['All', 'Active', 'Inactive', 'Draft'];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Tour Packages</h1>
          <p className="page-subtitle">{filtered.length} packages found</p>
        </div>
        <div className="page-actions">
          <button className="btn btn-secondary" onClick={() => alert('Exported as Excel!')}><Download size={14} /> Export</button>
          <button className="btn btn-primary" onClick={() => { setEditItem(null); setShowForm(true); }}><Plus size={14} /> New Package</button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="toolbar">
        <div className="search-input">
          <Search size={14} color="var(--text-3)" />
          <input placeholder="Search packages..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
        </div>
        <select className="filter-select" value={filterCat} onChange={e => { setFilterCat(e.target.value); setPage(1); }}>
          {categories.map(c => <option key={c}>{c}</option>)}
        </select>
        <select className="filter-select" value={filterStatus} onChange={e => { setFilterStatus(e.target.value); setPage(1); }}>
          {statuses.map(s => <option key={s}>{s}</option>)}
        </select>
        <div className="toolbar-spacer" />
        {selected.length > 0 && (
          <button className="btn btn-danger btn-sm" onClick={handleBulkDelete}><Trash2 size={13} /> Delete ({selected.length})</button>
        )}
      </div>

      {/* Table */}
      <div className="table-wrapper mb-4">
        <table className="table">
          <thead>
            <tr>
              <th><input type="checkbox" className="checkbox" checked={selected.length === paginated.length && paginated.length > 0} onChange={toggleAll} /></th>
              <th>Package</th>
              <th>Category</th>
              <th>Duration</th>
              <th>Price</th>
              <th>Bookings</th>
              <th>Rating</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginated.map(pkg => (
              <tr key={pkg.id}>
                <td><input type="checkbox" className="checkbox" checked={selected.includes(pkg.id)} onChange={() => toggleSelect(pkg.id)} /></td>
                <td>
                  <div className="user-row">
                    <img src={pkg.image} alt="" style={{ width: 40, height: 40, borderRadius: 'var(--r)', objectFit: 'cover' }} />
                    <div className="user-row-info">
                      <div className="name">{pkg.name}</div>
                      <div className="sub">📍 {pkg.destination}</div>
                    </div>
                  </div>
                </td>
                <td><span className="badge badge-primary">{pkg.category}</span></td>
                <td>{pkg.duration}</td>
                <td style={{ fontWeight: 700, color: 'var(--success)' }}>৳{pkg.price.toLocaleString()}</td>
                <td>{pkg.bookings}</td>
                <td><span className="stars">⭐</span> {pkg.rating}</td>
                <td><span className={`badge badge-${pkg.status === 'Active' ? 'success' : pkg.status === 'Inactive' ? 'danger' : 'warning'}`}>{pkg.status}</span></td>
                <td>
                  <div style={{ display: 'flex', gap: 4 }}>
                    <button className="btn btn-ghost btn-icon btn-sm" title="View" onClick={() => alert(`Viewing: ${pkg.name}`)}><Eye size={13} /></button>
                    <button className="btn btn-ghost btn-icon btn-sm" title="Edit" onClick={() => { setEditItem(pkg); setShowForm(true); }}><Edit2 size={13} /></button>
                    <button className="btn btn-ghost btn-icon btn-sm" title="Duplicate" onClick={() => handleDuplicate(pkg)}><Copy size={13} /></button>
                    <button className="btn btn-ghost btn-icon btn-sm" title="Delete" onClick={() => handleDelete(pkg.id)} style={{ color: 'var(--danger)' }}><Trash2 size={13} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="pagination">
          <button className="page-btn" disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button key={i} className={`page-btn ${page === i + 1 ? 'active' : ''}`} onClick={() => setPage(i + 1)}>{i + 1}</button>
          ))}
          <button className="page-btn" disabled={page === totalPages} onClick={() => setPage(page + 1)}>›</button>
        </div>
      )}

      {/* Create/Edit Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editItem ? 'Edit Package' : 'Create New Package'}</h3>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-row form-row-2">
                <div className="form-group"><label className="form-label">Package Name</label><input className="form-control" defaultValue={editItem?.name} placeholder="Enter package name" /></div>
                <div className="form-group"><label className="form-label">Destination</label><input className="form-control" defaultValue={editItem?.destination} placeholder="Enter destination" /></div>
              </div>
              <div className="form-row form-row-3">
                <div className="form-group"><label className="form-label">Category</label><select className="form-control" defaultValue={editItem?.category}><option>Beach</option><option>Wildlife</option><option>Adventure</option><option>Cultural</option><option>Nature</option></select></div>
                <div className="form-group"><label className="form-label">Duration</label><input className="form-control" defaultValue={editItem?.duration} placeholder="e.g. 5 Days" /></div>
                <div className="form-group"><label className="form-label">Price (৳)</label><input className="form-control" type="number" defaultValue={editItem?.price} placeholder="0" /></div>
              </div>
              <div className="form-row form-row-3">
                <div className="form-group"><label className="form-label">Discount (%)</label><input className="form-control" type="number" defaultValue={editItem?.discount} placeholder="0" /></div>
                <div className="form-group"><label className="form-label">Max People</label><input className="form-control" type="number" defaultValue={editItem?.maxPeople} placeholder="10" /></div>
                <div className="form-group"><label className="form-label">Difficulty</label><select className="form-control" defaultValue={editItem?.difficulty}><option>Easy</option><option>Moderate</option><option>Hard</option></select></div>
              </div>
              <div className="form-group"><label className="form-label">Description</label><textarea className="form-control" defaultValue="" placeholder="Package description..." rows={3} /></div>
              <div className="form-row form-row-2">
                <div className="form-group"><label className="form-label">Included Services</label><textarea className="form-control" placeholder="Transport, Meals..." rows={2} /></div>
                <div className="form-group"><label className="form-label">Excluded Services</label><textarea className="form-control" placeholder="Personal expenses..." rows={2} /></div>
              </div>
              <div className="form-group">
                <label className="form-label">Images</label>
                <div className="file-upload"><p style={{ color: 'var(--text-3)', fontSize: '0.85rem' }}>📁 Click or drag images to upload</p></div>
              </div>
              <div className="form-group"><label className="form-label">Status</label><select className="form-control" defaultValue={editItem?.status || 'Active'}><option>Active</option><option>Inactive</option><option>Draft</option></select></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowForm(false)}>{editItem ? 'Update Package' : 'Create Package'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PackagesPage;
