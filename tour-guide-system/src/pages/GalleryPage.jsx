import React, { useState } from 'react';
import { Plus, Trash2, Image as ImageIcon } from 'lucide-react';

const GalleryPage = () => {
  const [images, setImages] = useState(
    Array.from({ length: 12 }, (_, i) => ({
      id: i + 1,
      title: `Tour Highlight ${i + 1}`,
      url: `https://picsum.photos/seed/${i + 120}/600/400`,
      album: ['Sundarbans', 'Cox Bazar', 'Bandarban', 'Sylhet'][i % 4],
    }))
  );

  const handleDelete = (id) => setImages(images.filter(img => img.id !== id));

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Photo & Video Gallery</h1>
          <p className="page-subtitle">Media assets and tour photo albums</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert('Upload Modal Ready')}><Plus size={14} /> Upload Media</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: '1.25rem' }}>
        {images.map(img => (
          <div key={img.id} className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative' }}>
            <img src={img.url} alt={img.title} style={{ width: '100%', height: 180, objectFit: 'cover' }} />
            <div style={{ padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <p style={{ fontSize: '0.85rem', fontWeight: 600 }}>{img.title}</p>
                <span className="badge badge-secondary">{img.album}</span>
              </div>
              <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(img.id)}><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GalleryPage;
