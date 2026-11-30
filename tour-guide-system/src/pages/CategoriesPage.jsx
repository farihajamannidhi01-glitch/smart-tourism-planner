import React, { useState } from 'react';
import { Plus, Tag, Edit2, Trash2 } from 'lucide-react';

const CategoriesPage = () => {
  const [categories, setCategories] = useState([
    { id: 1, name: 'Beach & Coastal', count: 24, icon: '🏖️' },
    { id: 2, name: 'Wildlife & Jungle', count: 18, icon: '🐯' },
    { id: 3, name: 'Adventure Trekking', count: 15, icon: '🏔️' },
    { id: 4, name: 'Historical & Cultural', count: 20, icon: '🏛️' },
    { id: 5, name: 'Nature & Tea Gardens', count: 12, icon: '🍃' },
  ]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Categories</h1>
          <p className="page-subtitle">Manage tour package categories</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert('New Category Modal')}><Plus size={14} /> Add Category</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem' }}>
        {categories.map(c => (
          <div key={c.id} className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '1.8rem' }}>{c.icon}</span>
              <div>
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{c.name}</h3>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>{c.count} packages</p>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 4 }}>
              <button className="btn btn-ghost btn-sm btn-icon"><Edit2 size={13} /></button>
              <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => setCategories(categories.filter(x => x.id !== c.id))}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CategoriesPage;
