import React, { useEffect, useId, useRef, useState } from 'react';
import api from '../api/axios';
import { toast } from 'react-toastify';

const RESOURCE_CONFIGS = {
    packages: {
        title: 'Travel Packages',
        singular: 'Package',
        icon: '📦',
        publicUrl: '/packages',
        adminUrl: '/admin/packages',
        primaryField: 'name',
        fields: [
            { name: 'name', label: 'Package Name', type: 'text', required: true, placeholder: 'e.g. Bandarban Nilgiri Tour' },
            { name: 'destination_id', label: 'Destination', type: 'destination', required: true },
            { name: 'price', label: 'Price (BDT)', type: 'number', required: true, min: 0 },
            { name: 'duration_days', label: 'Duration (Days)', type: 'number', required: true, min: 1, defaultValue: '3' },
            { name: 'max_capacity', label: 'Max Capacity', type: 'number', required: true, min: 1, defaultValue: '20' },
            {
                name: 'difficulty',
                label: 'Difficulty',
                type: 'select',
                defaultValue: 'easy',
                options: [
                    { value: 'easy', label: 'Easy' },
                    { value: 'moderate', label: 'Moderate' },
                    { value: 'hard', label: 'Hard' },
                ],
            },
            { name: 'image', label: 'Image URL', type: 'url', placeholder: 'https://images.unsplash.com/...', fullWidth: true },
            { name: 'inclusions', label: 'Inclusions (comma-separated)', type: 'csv', placeholder: 'Hotel, Transport, Breakfast', fullWidth: true },
            { name: 'description', label: 'Description', type: 'textarea', required: true, fullWidth: true },
        ],
        columns: [
            { key: 'name', label: 'Package' },
            { key: 'destination', label: 'Destination', render: (r) => r.destination?.name || '—' },
            { key: 'price', label: 'Price', render: (r) => `৳${Number(r.price || 0).toLocaleString()}` },
            { key: 'duration_days', label: 'Duration', render: (r) => `${r.duration_days} Days` },
            { key: 'difficulty', label: 'Difficulty', render: (r) => String(r.difficulty || 'easy').toUpperCase() },
        ],
    },
    hotels: {
        title: 'Hotels & Resorts',
        singular: 'Hotel',
        icon: '🏨',
        publicUrl: '/hotels',
        adminUrl: '/admin/hotels',
        primaryField: 'name',
        fields: [
            { name: 'name', label: 'Hotel Name', type: 'text', required: true, placeholder: 'e.g. Sea Pearl Beach Resort' },
            { name: 'destination_id', label: 'Destination', type: 'destination', required: true },
            { name: 'address', label: 'Address', type: 'text', required: true, placeholder: 'Street / Area' },
            { name: 'price_per_night', label: 'Price / Night (BDT)', type: 'number', required: true, min: 0 },
            {
                name: 'star_rating',
                label: 'Star Rating',
                type: 'select',
                required: true,
                defaultValue: '4',
                options: [5, 4, 3, 2, 1].map((s) => ({ value: String(s), label: `${s} Stars` })),
            },
            { name: 'phone', label: 'Phone', type: 'text', placeholder: '+880-...' },
            { name: 'email', label: 'Email', type: 'email', placeholder: 'info@hotel.com' },
            { name: 'image', label: 'Image URL', type: 'url', placeholder: 'https://images.unsplash.com/...' },
            { name: 'amenities', label: 'Amenities (comma-separated)', type: 'csv', placeholder: 'WiFi, Pool, Breakfast', fullWidth: true },
        ],
        columns: [
            { key: 'name', label: 'Hotel' },
            { key: 'destination', label: 'Destination', render: (r) => r.destination?.name || '—' },
            { key: 'address', label: 'Address' },
            { key: 'price_per_night', label: 'Nightly Rate', render: (r) => `৳${Number(r.price_per_night || 0).toLocaleString()}` },
            { key: 'star_rating', label: 'Stars', render: (r) => '★'.repeat(Number(r.star_rating || 3)) },
        ],
    },
    transports: {
        title: 'Transports',
        singular: 'Transport',
        icon: '🚌',
        publicUrl: '/transports',
        adminUrl: '/admin/transports',
        primaryField: 'provider_name',
        fields: [
            { name: 'provider_name', label: 'Provider Name', type: 'text', required: true, placeholder: 'e.g. Green Line Paribahan' },
            {
                name: 'type',
                label: 'Transport Type',
                type: 'select',
                required: true,
                defaultValue: 'bus',
                options: ['bus', 'flight', 'train', 'car', 'ferry', 'other'].map((t) => ({ value: t, label: t.toUpperCase() })),
            },
            { name: 'destination_id', label: 'Destination', type: 'destination', required: true },
            { name: 'from_location', label: 'From Location', type: 'text', required: true, defaultValue: 'Dhaka' },
            { name: 'price', label: 'Ticket Price (BDT)', type: 'number', required: true, min: 0 },
            { name: 'duration_hours', label: 'Duration (Hours)', type: 'number', min: 1 },
            { name: 'contact', label: 'Contact Number', type: 'text', placeholder: '+880-...', fullWidth: true },
        ],
        columns: [
            { key: 'provider_name', label: 'Provider' },
            { key: 'type', label: 'Type', render: (r) => String(r.type || '').toUpperCase() },
            { key: 'destination', label: 'Destination', render: (r) => r.destination?.name || '—' },
            { key: 'from_location', label: 'From' },
            { key: 'price', label: 'Price', render: (r) => `৳${Number(r.price || 0).toLocaleString()}` },
        ],
    },
    shops: {
        title: 'Local Shops & Restaurants',
        singular: 'Local Shop',
        icon: '🛍️',
        publicUrl: '/local-shops',
        adminUrl: '/admin/local-shops',
        primaryField: 'name',
        fields: [
            { name: 'name', label: 'Shop / Café Name', type: 'text', required: true, placeholder: 'e.g. Poushee Restaurant' },
            {
                name: 'type',
                label: 'Type',
                type: 'select',
                required: true,
                defaultValue: 'restaurant',
                options: ['restaurant', 'cafe', 'shop', 'market', 'souvenir', 'pharmacy', 'other'].map((t) => ({
                    value: t,
                    label: t.charAt(0).toUpperCase() + t.slice(1),
                })),
            },
            { name: 'destination_id', label: 'Destination', type: 'destination', required: true },
            { name: 'address', label: 'Address', type: 'text', required: true },
            { name: 'average_spend', label: 'Avg Spend (BDT)', type: 'number', min: 0 },
            { name: 'phone', label: 'Phone', type: 'text', placeholder: '+880-...' },
            { name: 'image', label: 'Image URL', type: 'url', placeholder: 'https://images.unsplash.com/...', fullWidth: true },
            { name: 'description', label: 'Description', type: 'textarea', fullWidth: true },
        ],
        columns: [
            { key: 'name', label: 'Shop / Café' },
            { key: 'type', label: 'Type', render: (r) => String(r.type || '').toUpperCase() },
            { key: 'destination', label: 'Destination', render: (r) => r.destination?.name || '—' },
            { key: 'address', label: 'Address' },
            { key: 'average_spend', label: 'Avg Spend', render: (r) => `৳${Number(r.average_spend || 0).toLocaleString()}` },
        ],
    },
};

const setupDialogFallback = (dialog) => {
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return null;
    let pressedOutside = false;
    const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const onPointerDown = (e) => { pressedOutside = isOutside(e); };
    const onPointerUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
        pressedOutside = false;
    };
    dialog.addEventListener('pointerdown', onPointerDown);
    dialog.addEventListener('pointerup', onPointerUp);
    return () => {
        dialog.removeEventListener('pointerdown', onPointerDown);
        dialog.removeEventListener('pointerup', onPointerUp);
    };
};

const AdminResourceCrud = ({ resourceKey, destinations = [], onChanged }) => {
    const config = RESOURCE_CONFIGS[resourceKey];
    const baseId = useId();
    const captionId = `${baseId}-caption`;
    const searchId = `${baseId}-search`;
    const formTitleId = `${baseId}-form-title`;
    const deleteTitleId = `${baseId}-del-title`;

    const formDialogRef = useRef(null);
    const deleteDialogRef = useRef(null);

    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingItem, setEditingItem] = useState(null);
    const [deletingItem, setDeletingItem] = useState(null);
    const [formValues, setFormValues] = useState({});
    const [submitting, setSubmitting] = useState(false);

    const fetchItems = async () => {
        setLoading(true);
        try {
            const res = await api.get(config.publicUrl, { params: { per_page: 100 } });
            const list = res.data.data || res.data || [];
            setItems(Array.isArray(list) ? list : []);
        } catch (error) {
            toast.error(`Failed to load ${config.title.toLowerCase()}`);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, [resourceKey]);

    useEffect(() => {
        const dialog = formDialogRef.current;
        if (!dialog) return;
        if (modalOpen && !dialog.open) dialog.showModal();
        else if (!modalOpen && dialog.open) dialog.close();
    }, [modalOpen]);

    useEffect(() => {
        const dialog = deleteDialogRef.current;
        if (!dialog) return;
        if (deletingItem && !dialog.open) dialog.showModal();
        else if (!deletingItem && dialog.open) dialog.close();
    }, [deletingItem]);

    useEffect(() => {
        const fDialog = formDialogRef.current;
        const dDialog = deleteDialogRef.current;
        const cleanF = setupDialogFallback(fDialog);
        const cleanD = setupDialogFallback(dDialog);
        const onFClose = () => { if (fDialog) fDialog.returnValue = ''; setModalOpen(false); setEditingItem(null); };
        const onDClose = () => { if (dDialog) dDialog.returnValue = ''; setDeletingItem(null); };
        fDialog?.addEventListener('close', onFClose);
        dDialog?.addEventListener('close', onDClose);
        return () => {
            cleanF?.();
            cleanD?.();
            fDialog?.removeEventListener('close', onFClose);
            dDialog?.removeEventListener('close', onDClose);
        };
    }, []);

    const openModal = (item = null) => {
        const initial = {};
        for (const field of config.fields) {
            const existing = item?.[field.name];
            if (field.type === 'csv') {
                initial[field.name] = Array.isArray(existing) ? existing.join(', ') : (existing || '');
            } else if (field.type === 'destination') {
                initial[field.name] = existing ? String(existing) : (destinations[0]?.id ? String(destinations[0].id) : '');
            } else {
                initial[field.name] = existing !== undefined && existing !== null ? String(existing) : (field.defaultValue || '');
            }
        }
        setEditingItem(item);
        setFormValues(initial);
        setModalOpen(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const payload = {};
        for (const field of config.fields) {
            const raw = (formValues[field.name] ?? '').trim();
            if (field.type === 'csv') {
                payload[field.name] = raw.split(',').map((s) => s.trim()).filter(Boolean);
            } else if (field.type === 'number' || field.type === 'destination') {
                payload[field.name] = raw === '' ? null : Number(raw);
            } else {
                payload[field.name] = raw === '' ? null : raw;
            }
        }

        setSubmitting(true);
        try {
            if (editingItem) {
                await api.put(`${config.adminUrl}/${editingItem.id}`, payload);
                toast.success(`${config.singular} updated!`);
            } else {
                await api.post(config.adminUrl, payload);
                toast.success(`${config.singular} created!`);
            }
            setModalOpen(false);
            setEditingItem(null);
            await fetchItems();
            onChanged?.();
        } catch (error) {
            const msg = error.response?.data?.message || `Failed to save ${config.singular.toLowerCase()}`;
            toast.error(msg);
        } finally {
            setSubmitting(false);
        }
    };

    const handleDelete = async () => {
        if (!deletingItem) return;
        setSubmitting(true);
        try {
            await api.delete(`${config.adminUrl}/${deletingItem.id}`);
            toast.success(`${config.singular} deleted`);
            setDeletingItem(null);
            await fetchItems();
            onChanged?.();
        } catch (error) {
            toast.error(`Failed to delete ${config.singular.toLowerCase()}`);
        } finally {
            setSubmitting(false);
        }
    };

    const q = search.trim().toLowerCase();
    const filtered = items.filter((item) => {
        if (!q) return true;
        return `${item[config.primaryField] || ''} ${item.destination?.name || ''} ${item.address || ''} ${item.from_location || ''}`
            .toLowerCase()
            .includes(q);
    });

    return (
        <div style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.10)',
            borderRadius: '16px',
            padding: '1.5rem',
            marginBottom: '2rem',
        }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                <h3 id={captionId} style={{ color: '#14B8A6', fontWeight: '700', fontSize: '1rem', margin: 0 }}>
                    {config.icon} Manage {config.title} ({filtered.length})
                </h3>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                    <search>
                        <label htmlFor={searchId} style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)' }}>
                            Filter {config.title}
                        </label>
                        <input
                            id={searchId}
                            type="search"
                            className="form-control"
                            placeholder={`Filter ${config.title.toLowerCase()}...`}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            style={{ minHeight: '40px', padding: '0.45rem 0.85rem', width: '220px' }}
                        />
                    </search>
                    <button type="button" className="btn btn-teal btn-sm" onClick={() => openModal(null)}>
                        + Add {config.singular}
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex-center py-10"><div className="spinner"></div></div>
            ) : filtered.length > 0 ? (
                <div tabIndex={0} role="region" aria-labelledby={captionId} className="table-wrapper">
                    <table className="responsive-admin-table">
                        <caption style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden', clipPath: 'inset(50%)' }}>
                            {config.title} CRUD table
                        </caption>
                        <thead>
                            <tr>
                                {config.columns.map((col) => (
                                    <th key={col.key}>{col.label}</th>
                                ))}
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((row) => (
                                <tr key={row.id}>
                                    {config.columns.map((col, idx) => {
                                        const cellValue = col.render ? col.render(row) : (row[col.key] || '—');
                                        return idx === 0 ? (
                                            <th key={col.key} scope="row">{cellValue}</th>
                                        ) : (
                                            <td key={col.key} data-label={col.label} style={{ color: '#CBD5E1', fontSize: '0.9rem' }}>
                                                {cellValue}
                                            </td>
                                        );
                                    })}
                                    <td data-label="Actions">
                                        <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                                            <button
                                                type="button"
                                                onClick={() => openModal(row)}
                                                style={{
                                                    padding: '0.35rem 0.75rem', borderRadius: '8px',
                                                    background: 'rgba(20,184,166,0.18)', border: '1px solid rgba(20,184,166,0.35)',
                                                    color: '#14B8A6', fontWeight: '600', fontSize: '0.8rem', cursor: 'pointer',
                                                }}
                                            >
                                                ✎ Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setDeletingItem(row)}
                                                style={{
                                                    padding: '0.35rem 0.75rem', borderRadius: '8px',
                                                    background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
                                                    color: '#EF4444', fontWeight: '600', fontSize: '0.8rem', cursor: 'pointer',
                                                }}
                                            >
                                                🗑 Delete
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <p style={{ textAlign: 'center', padding: '2rem', color: '#94A3B8' }}>
                    No {config.title.toLowerCase()} found. Click &ldquo;+ Add {config.singular}&rdquo; to create one.
                </p>
            )}

            {/* Create / Edit Modal */}
            <dialog ref={formDialogRef} className="app-dialog" closedby="any" aria-labelledby={formTitleId}>
                <div className="app-dialog__header">
                    <h1 id={formTitleId} className="app-dialog__title">
                        {editingItem ? `Edit ${config.singular}` : `Add New ${config.singular}`}
                    </h1>
                    <button type="button" className="app-dialog__close" onClick={() => setModalOpen(false)} aria-label="Close dialog">✕</button>
                </div>
                <form className="app-dialog__body" onSubmit={handleSubmit} aria-labelledby={formTitleId}>
                    <div className="app-dialog__grid">
                        {config.fields.map((field, index) => {
                            const id = `${baseId}-f-${field.name}`;
                            const value = formValues[field.name] ?? '';
                            const onChange = (e) => setFormValues((prev) => ({ ...prev, [field.name]: e.target.value }));

                            return (
                                <div
                                    key={field.name}
                                    className="form-group"
                                    style={field.fullWidth ? { gridColumn: '1 / -1' } : undefined}
                                >
                                    <label htmlFor={id} className="form-label">
                                        {field.label} {field.required && <span aria-hidden="true">*</span>}
                                    </label>
                                    {field.type === 'destination' ? (
                                        <select id={id} className="form-control" required={field.required} value={value} onChange={onChange} autoFocus={index === 0}>
                                            <option value="">Select destination</option>
                                            {destinations.map((d) => (
                                                <option key={d.id} value={d.id}>{d.name}</option>
                                            ))}
                                        </select>
                                    ) : field.type === 'select' ? (
                                        <select id={id} className="form-control" required={field.required} value={value} onChange={onChange}>
                                            {field.options.map((opt) => (
                                                <option key={opt.value} value={opt.value}>{opt.label}</option>
                                            ))}
                                        </select>
                                    ) : field.type === 'textarea' ? (
                                        <textarea id={id} rows={3} className="form-control" required={field.required} value={value} onChange={onChange} placeholder={field.placeholder} />
                                    ) : (
                                        <input
                                            id={id}
                                            type={field.type === 'csv' ? 'text' : field.type}
                                            min={field.min}
                                            className="form-control"
                                            required={field.required}
                                            value={value}
                                            onChange={onChange}
                                            placeholder={field.placeholder}
                                            autoFocus={index === 0}
                                        />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                    <div className="app-dialog__footer">
                        <button type="button" className="btn btn-outline" onClick={() => setModalOpen(false)} disabled={submitting}>Cancel</button>
                        <button type="submit" className="btn btn-teal" disabled={submitting}>
                            {submitting ? 'Saving...' : editingItem ? 'Save Changes' : `Add ${config.singular}`}
                        </button>
                    </div>
                </form>
            </dialog>

            {/* Delete Confirmation Modal */}
            <dialog ref={deleteDialogRef} className="app-dialog app-dialog--sm" aria-labelledby={deleteTitleId}>
                <div className="app-dialog__header">
                    <h1 id={deleteTitleId} className="app-dialog__title">Delete {config.singular}?</h1>
                    <button type="button" className="app-dialog__close" onClick={() => setDeletingItem(null)} aria-label="Close confirmation dialog">✕</button>
                </div>
                <div className="app-dialog__body">
                    <p style={{ color: '#CBD5E1', lineHeight: 1.6 }}>
                        Are you sure you want to delete <strong>{deletingItem?.[config.primaryField]}</strong>?
                    </p>
                    <div className="app-dialog__footer">
                        <button type="button" className="btn btn-outline" autoFocus disabled={submitting} onClick={() => setDeletingItem(null)}>Cancel</button>
                        <button type="button" className="btn btn-danger" disabled={submitting} onClick={handleDelete}>
                            {submitting ? 'Deleting...' : 'Delete'}
                        </button>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default AdminResourceCrud;
