import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Eye } from 'lucide-react';
import { BLOGS } from '../data/mockData';

const BlogsPage = () => {
  const [data, setData] = useState(BLOGS);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editItem, setEditItem] = useState(null);

  const filtered = data.filter(b => b.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Blogs & Travel Stories</h1>
          <p className="page-subtitle">Publish travel guides and promotional articles</p>
        </div>
        <button className="btn btn-primary" onClick={() => { setEditItem(null); setShowForm(true); }}><Plus size={14} /> New Post</button>
      </div>

      <div className="toolbar">
        <div className="search-input">
          <Search size={14} color="var(--text-3)" />
          <input placeholder="Search blogs..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
        {filtered.map(b => (
          <div key={b.id} className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <img src={b.image} alt={b.title} style={{ width: '100%', height: 160, objectFit: 'cover' }} />
            <div style={{ padding: '1.25rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span className="badge badge-primary">{b.category}</span>
                <span className={`badge badge-${b.status === 'Published' ? 'success' : 'warning'}`}>{b.status}</span>
              </div>
              <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem', lineHeight: 1.4 }}>{b.title}</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-3)' }}>By {b.author} • {b.views} views • {b.date}</p>
              <div style={{ display: 'flex', gap: 6, marginTop: '1rem', borderTop: '1px solid var(--border)', paddingTop: '0.75rem' }}>
                <button className="btn btn-ghost btn-sm btn-icon"><Eye size={13} /></button>
                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => { setEditItem(b); setShowForm(true); }}><Edit2 size={13} /></button>
                <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => setData(data.filter(x => x.id !== b.id))}><Trash2 size={13} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h3 className="modal-title">{editItem ? 'Edit Post' : 'New Blog Post'}</h3>
              <button className="modal-close" onClick={() => setShowForm(false)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="form-group"><label className="form-label">Post Title</label><input className="form-control" defaultValue={editItem?.title} placeholder="Title" /></div>
              <div className="form-row form-row-2">
                <div className="form-group"><label className="form-label">Category</label><select className="form-control"><option>Travel Guide</option><option>Wildlife</option><option>Budget</option><option>Culture</option></select></div>
                <div className="form-group"><label className="form-label">Status</label><select className="form-control"><option>Published</option><option>Draft</option></select></div>
              </div>
              <div className="form-group"><label className="form-label">Content</label><textarea className="form-control" rows={5} placeholder="Write post content..." /></div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => setShowForm(false)}>Save Post</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BlogsPage;
