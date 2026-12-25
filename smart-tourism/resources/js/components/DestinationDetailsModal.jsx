import React, { useEffect, useId, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';
import { toast } from 'react-toastify';

const INITIAL_PKG = { name: '', description: '', price: '', duration_days: '3', max_capacity: '20', difficulty: 'easy', inclusions: '' };
const INITIAL_HOTEL = { name: '', address: '', price_per_night: '', star_rating: '4', amenities: '' };
const INITIAL_TRANSPORT = { provider_name: '', type: 'bus', from_location: 'Dhaka', price: '', duration_hours: '' };

const DestinationDetailsModal = ({ destinationId, initialDestination = null, onClose, onUpdated }) => {
    const dialogRef = useRef(null);
    const baseId = useId();
    const titleId = `${baseId}-title`;

    const [detail, setDetail] = useState(initialDestination);
    const [loading, setLoading] = useState(false);
    const [activeTab, setActiveTab] = useState('overview');
    const [showAddForm, setShowAddForm] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const [pkgForm, setPkgForm] = useState(INITIAL_PKG);
    const [hotelForm, setHotelForm] = useState(INITIAL_HOTEL);
    const [transportForm, setTransportForm] = useState(INITIAL_TRANSPORT);

    const isOpen = Boolean(destinationId);

    const fetchDetail = async () => {
        if (!destinationId) return;
        setLoading(true);
        try {
            const res = await api.get(`/destinations/${destinationId}`);
            setDetail(res.data);
        } catch (error) {
            toast.error('Failed to load destination details');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (isOpen) {
            setDetail(initialDestination);
            setActiveTab('overview');
            setShowAddForm(false);
            fetchDetail();
        }
    }, [destinationId]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (isOpen && !dialog.open) {
            dialog.showModal();
        } else if (!isOpen && dialog.open) {
            dialog.close();
        }
    }, [isOpen]);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        const handleClose = () => {
            dialog.returnValue = '';
            onClose?.();
        };

        dialog.addEventListener('close', handleClose);

        let cleanupFallback = null;
        if (!('closedBy' in HTMLDialogElement.prototype)) {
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
            cleanupFallback = () => {
                dialog.removeEventListener('pointerdown', onPointerDown);
                dialog.removeEventListener('pointerup', onPointerUp);
            };
        }

        return () => {
            dialog.removeEventListener('close', handleClose);
            cleanupFallback?.();
        };
    }, [onClose]);

    const handleAddPackage = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/admin/packages', {
                destination_id: destinationId,
                name: pkgForm.name.trim(),
                description: pkgForm.description.trim(),
                price: Number(pkgForm.price),
                duration_days: Number(pkgForm.duration_days),
                max_capacity: Number(pkgForm.max_capacity),
                difficulty: pkgForm.difficulty,
                inclusions: pkgForm.inclusions.split(',').map((s) => s.trim()).filter(Boolean),
            });
            toast.success('Package added!');
            setPkgForm(INITIAL_PKG);
            setShowAddForm(false);
            await fetchDetail();
            onUpdated?.();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add package');
        } finally {
            setSubmitting(false);
        }
    };

    const handleAddHotel = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/admin/hotels', {
                destination_id: destinationId,
                name: hotelForm.name.trim(),
                address: hotelForm.address.trim(),
                price_per_night: Number(hotelForm.price_per_night),
                star_rating: Number(hotelForm.star_rating),
                amenities: hotelForm.amenities.split(',').map((s) => s.trim()).filter(Boolean),
            });
            toast.success('Hotel added!');
            setHotelForm(INITIAL_HOTEL);
            setShowAddForm(false);
            await fetchDetail();
            onUpdated?.();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add hotel');
        } finally {
            setSubmitting(false);
        }
    };

    const handleAddTransport = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/admin/transports', {
                destination_id: destinationId,
                provider_name: transportForm.provider_name.trim(),
                type: transportForm.type,
                from_location: transportForm.from_location.trim(),
                price: Number(transportForm.price),
                duration_hours: transportForm.duration_hours ? Number(transportForm.duration_hours) : null,
            });
            toast.success('Transport added!');
            setTransportForm(INITIAL_TRANSPORT);
            setShowAddForm(false);
            await fetchDetail();
            onUpdated?.();
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to add transport');
        } finally {
            setSubmitting(false);
        }
    };

    const handleDeleteResource = async (endpoint, id, label) => {
        try {
            await api.delete(`/admin/${endpoint}/${id}`);
            toast.success(`${label} deleted`);
            await fetchDetail();
            onUpdated?.();
        } catch (error) {
            toast.error(`Failed to delete ${label.toLowerCase()}`);
        }
    };

    const packages = detail?.packages || [];
    const hotels = detail?.hotels || [];
    const transports = detail?.transports || [];

    const tabs = [
        { id: 'overview', label: 'Overview' },
        { id: 'packages', label: `Packages (${packages.length})` },
        { id: 'hotels', label: `Hotels (${hotels.length})` },
        { id: 'transports', label: `Transports (${transports.length})` },
    ];

    return (
        <dialog
            ref={dialogRef}
            className="app-dialog"
            style={{ width: 'min(820px, calc(100vw - 2rem))' }}
            closedby="any"
            aria-labelledby={titleId}
        >
            <div className="app-dialog__header">
                <div>
                    <h1 id={titleId} className="app-dialog__title">
                        {detail?.name || 'Destination Details'}
                    </h1>
                    {detail && (
                        <p style={{ color: '#94A3B8', fontSize: '0.85rem', marginTop: '0.2rem' }}>
                            📍 {detail.location}, {detail.country} · <span style={{ textTransform: 'capitalize', color: '#14B8A6' }}>{detail.category}</span>
                        </p>
                    )}
                </div>
                <button
                    type="button"
                    className="app-dialog__close"
                    onClick={() => dialogRef.current?.close()}
                    aria-label="Close destination details"
                >
                    ✕
                </button>
            </div>

            <div className="app-dialog__body">
                {/* Section Tabs */}
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '0.75rem' }}>
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => { setActiveTab(tab.id); setShowAddForm(false); }}
                            style={{
                                padding: '0.45rem 0.9rem',
                                borderRadius: '8px',
                                border: activeTab === tab.id ? '1px solid rgba(20,184,166,0.5)' : '1px solid rgba(255,255,255,0.1)',
                                background: activeTab === tab.id ? 'rgba(20,184,166,0.2)' : 'rgba(255,255,255,0.04)',
                                color: activeTab === tab.id ? '#14B8A6' : '#CBD5E1',
                                fontWeight: '600',
                                fontSize: '0.85rem',
                                cursor: 'pointer',
                            }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                {loading && !detail ? (
                    <div className="flex-center py-10"><div className="spinner"></div></div>
                ) : detail && (
                    <>
                        {activeTab === 'overview' && (
                            <div style={{ display: 'grid', gap: '1rem' }}>
                                {detail.image && (
                                    <img
                                        src={detail.image}
                                        alt={detail.name}
                                        style={{ width: '100%', height: '200px', objectFit: 'cover', borderRadius: '12px' }}
                                    />
                                )}
                                <p style={{ color: '#CBD5E1', lineHeight: 1.7 }}>{detail.description}</p>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '0.75rem' }}>
                                    <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                        <p style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Budget Range</p>
                                        <p style={{ fontWeight: '700', color: '#F59E0B', marginTop: '4px' }}>
                                            ৳{Number(detail.min_price || 0).toLocaleString()} – ৳{Number(detail.max_price || 0).toLocaleString()}
                                        </p>
                                    </div>
                                    <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                        <p style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Rating & Reviews</p>
                                        <p style={{ fontWeight: '700', color: '#14B8A6', marginTop: '4px' }}>
                                            ★ {Number(detail.average_rating || 0).toFixed(1)} ({detail.reviews_count || 0} reviews)
                                        </p>
                                    </div>
                                    <div style={{ padding: '0.85rem', borderRadius: '10px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                        <p style={{ fontSize: '0.75rem', color: '#94A3B8' }}>Resources Linked</p>
                                        <p style={{ fontWeight: '700', color: '#E2E8F0', marginTop: '4px' }}>
                                            {packages.length} Pkg · {hotels.length} Hotels · {transports.length} Transports
                                        </p>
                                    </div>
                                </div>
                                {Array.isArray(detail.highlights) && detail.highlights.length > 0 && (
                                    <div>
                                        <p style={{ fontSize: '0.82rem', color: '#94A3B8', marginBottom: '0.4rem' }}>Highlights</p>
                                        <ul className="highlights-list">
                                            {detail.highlights.map((hl, idx) => <li key={idx}>✨ {hl}</li>)}
                                        </ul>
                                    </div>
                                )}
                                {Array.isArray(detail.best_time_to_visit) && detail.best_time_to_visit.length > 0 && (
                                    <p style={{ fontSize: '0.88rem', color: '#94A3B8' }}>
                                        <strong style={{ color: '#E2E8F0' }}>Best Time to Visit:</strong> {detail.best_time_to_visit.join(', ')}
                                    </p>
                                )}
                                <div>
                                    <Link
                                        to={`/destinations/${detail.id}`}
                                        className="text-teal"
                                        onClick={() => dialogRef.current?.close()}
                                    >
                                        Open Public Destination Page →
                                    </Link>
                                </div>
                            </div>
                        )}

                        {activeTab === 'packages' && (
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                    <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>Travel packages for {detail.name}</p>
                                    <button
                                        type="button"
                                        className="btn btn-teal btn-sm"
                                        onClick={() => setShowAddForm((prev) => !prev)}
                                    >
                                        {showAddForm ? 'Cancel' : '+ Add Package'}
                                    </button>
                                </div>

                                {showAddForm && (
                                    <form onSubmit={handleAddPackage} style={{ padding: '1rem', marginBottom: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(20,184,166,0.25)' }}>
                                        <div className="app-dialog__grid">
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-pkg-name`} className="form-label">Package Name *</label>
                                                <input id={`${baseId}-pkg-name`} className="form-control" required value={pkgForm.name} onChange={(e) => setPkgForm({ ...pkgForm, name: e.target.value })} placeholder="e.g. 3-Day Island Escape" />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-pkg-price`} className="form-label">Price (BDT) *</label>
                                                <input id={`${baseId}-pkg-price`} type="number" min="0" className="form-control" required value={pkgForm.price} onChange={(e) => setPkgForm({ ...pkgForm, price: e.target.value })} />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-pkg-days`} className="form-label">Duration (Days) *</label>
                                                <input id={`${baseId}-pkg-days`} type="number" min="1" className="form-control" required value={pkgForm.duration_days} onChange={(e) => setPkgForm({ ...pkgForm, duration_days: e.target.value })} />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-pkg-diff`} className="form-label">Difficulty</label>
                                                <select id={`${baseId}-pkg-diff`} className="form-control" value={pkgForm.difficulty} onChange={(e) => setPkgForm({ ...pkgForm, difficulty: e.target.value })}>
                                                    <option value="easy">Easy</option>
                                                    <option value="moderate">Moderate</option>
                                                    <option value="hard">Hard</option>
                                                </select>
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor={`${baseId}-pkg-inc`} className="form-label">Inclusions (comma-separated)</label>
                                            <input id={`${baseId}-pkg-inc`} className="form-control" value={pkgForm.inclusions} onChange={(e) => setPkgForm({ ...pkgForm, inclusions: e.target.value })} placeholder="Hotel stay, Breakfast, Boat ride" />
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor={`${baseId}-pkg-desc`} className="form-label">Description *</label>
                                            <textarea id={`${baseId}-pkg-desc`} rows={2} className="form-control" required value={pkgForm.description} onChange={(e) => setPkgForm({ ...pkgForm, description: e.target.value })} />
                                        </div>
                                        <button type="submit" className="btn btn-teal btn-sm" disabled={submitting}>
                                            {submitting ? 'Saving...' : 'Save Package'}
                                        </button>
                                    </form>
                                )}

                                {packages.length > 0 ? (
                                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                                        {packages.map((pkg) => (
                                            <div key={pkg.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                                <div>
                                                    <h2 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--white)', margin: 0 }}>{pkg.name}</h2>
                                                    <p style={{ fontSize: '0.84rem', color: '#94A3B8', marginTop: '4px' }}>
                                                        {pkg.duration_days} Days · {pkg.difficulty} · <strong style={{ color: '#F59E0B' }}>৳{Number(pkg.price).toLocaleString()}</strong>
                                                    </p>
                                                    <p style={{ fontSize: '0.82rem', color: '#CBD5E1', marginTop: '4px' }}>{pkg.description}</p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteResource('packages', pkg.id, 'Package')}
                                                    style={{ padding: '0.35rem 0.75rem', borderRadius: '8px', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444', fontSize: '0.8rem', cursor: 'pointer', flexShrink: 0 }}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-muted text-center py-6">No packages linked to {detail.name} yet.</p>
                                )}
                            </div>
                        )}

                        {activeTab === 'hotels' && (
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                    <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>Hotels in {detail.name}</p>
                                    <button
                                        type="button"
                                        className="btn btn-teal btn-sm"
                                        onClick={() => setShowAddForm((prev) => !prev)}
                                    >
                                        {showAddForm ? 'Cancel' : '+ Add Hotel'}
                                    </button>
                                </div>

                                {showAddForm && (
                                    <form onSubmit={handleAddHotel} style={{ padding: '1rem', marginBottom: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(20,184,166,0.25)' }}>
                                        <div className="app-dialog__grid">
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-htl-name`} className="form-label">Hotel Name *</label>
                                                <input id={`${baseId}-htl-name`} className="form-control" required value={hotelForm.name} onChange={(e) => setHotelForm({ ...hotelForm, name: e.target.value })} />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-htl-price`} className="form-label">Price / Night (BDT) *</label>
                                                <input id={`${baseId}-htl-price`} type="number" min="0" className="form-control" required value={hotelForm.price_per_night} onChange={(e) => setHotelForm({ ...hotelForm, price_per_night: e.target.value })} />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-htl-addr`} className="form-label">Address *</label>
                                                <input id={`${baseId}-htl-addr`} className="form-control" required value={hotelForm.address} onChange={(e) => setHotelForm({ ...hotelForm, address: e.target.value })} />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-htl-star`} className="form-label">Star Rating *</label>
                                                <select id={`${baseId}-htl-star`} className="form-control" value={hotelForm.star_rating} onChange={(e) => setHotelForm({ ...hotelForm, star_rating: e.target.value })}>
                                                    {[5, 4, 3, 2, 1].map((s) => <option key={s} value={s}>{s} Stars</option>)}
                                                </select>
                                            </div>
                                        </div>
                                        <div className="form-group">
                                            <label htmlFor={`${baseId}-htl-amen`} className="form-label">Amenities (comma-separated)</label>
                                            <input id={`${baseId}-htl-amen`} className="form-control" value={hotelForm.amenities} onChange={(e) => setHotelForm({ ...hotelForm, amenities: e.target.value })} placeholder="WiFi, Breakfast, Sea View" />
                                        </div>
                                        <button type="submit" className="btn btn-teal btn-sm" disabled={submitting}>
                                            {submitting ? 'Saving...' : 'Save Hotel'}
                                        </button>
                                    </form>
                                )}

                                {hotels.length > 0 ? (
                                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                                        {hotels.map((htl) => (
                                            <div key={htl.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                                <div>
                                                    <h2 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--white)', margin: 0 }}>{htl.name} ({'★'.repeat(Number(htl.star_rating || 3))})</h2>
                                                    <p style={{ fontSize: '0.84rem', color: '#94A3B8', marginTop: '4px' }}>
                                                        {htl.address} · <strong style={{ color: '#F59E0B' }}>৳{Number(htl.price_per_night).toLocaleString()}/night</strong>
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteResource('hotels', htl.id, 'Hotel')}
                                                    style={{ padding: '0.35rem 0.75rem', borderRadius: '8px', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444', fontSize: '0.8rem', cursor: 'pointer', flexShrink: 0 }}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-muted text-center py-6">No hotels linked to {detail.name} yet.</p>
                                )}
                            </div>
                        )}

                        {activeTab === 'transports' && (
                            <div>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                    <p style={{ color: '#94A3B8', fontSize: '0.9rem' }}>Transports to {detail.name}</p>
                                    <button
                                        type="button"
                                        className="btn btn-teal btn-sm"
                                        onClick={() => setShowAddForm((prev) => !prev)}
                                    >
                                        {showAddForm ? 'Cancel' : '+ Add Transport'}
                                    </button>
                                </div>

                                {showAddForm && (
                                    <form onSubmit={handleAddTransport} style={{ padding: '1rem', marginBottom: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(20,184,166,0.25)' }}>
                                        <div className="app-dialog__grid">
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-tr-prov`} className="form-label">Provider Name *</label>
                                                <input id={`${baseId}-tr-prov`} className="form-control" required value={transportForm.provider_name} onChange={(e) => setTransportForm({ ...transportForm, provider_name: e.target.value })} placeholder="e.g. Green Line" />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-tr-type`} className="form-label">Type *</label>
                                                <select id={`${baseId}-tr-type`} className="form-control" value={transportForm.type} onChange={(e) => setTransportForm({ ...transportForm, type: e.target.value })}>
                                                    {['bus', 'flight', 'train', 'car', 'ferry', 'other'].map((t) => (
                                                        <option key={t} value={t}>{t.toUpperCase()}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-tr-from`} className="form-label">From Location *</label>
                                                <input id={`${baseId}-tr-from`} className="form-control" required value={transportForm.from_location} onChange={(e) => setTransportForm({ ...transportForm, from_location: e.target.value })} />
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={`${baseId}-tr-price`} className="form-label">Price (BDT) *</label>
                                                <input id={`${baseId}-tr-price`} type="number" min="0" className="form-control" required value={transportForm.price} onChange={(e) => setTransportForm({ ...transportForm, price: e.target.value })} />
                                            </div>
                                        </div>
                                        <button type="submit" className="btn btn-teal btn-sm" disabled={submitting}>
                                            {submitting ? 'Saving...' : 'Save Transport'}
                                        </button>
                                    </form>
                                )}

                                {transports.length > 0 ? (
                                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                                        {transports.map((tr) => (
                                            <div key={tr.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '12px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)' }}>
                                                <div>
                                                    <h2 style={{ fontSize: '1rem', fontWeight: '700', color: 'var(--white)', margin: 0 }}>{tr.provider_name} ({tr.type.toUpperCase()})</h2>
                                                    <p style={{ fontSize: '0.84rem', color: '#94A3B8', marginTop: '4px' }}>
                                                        From {tr.from_location} · <strong style={{ color: '#F59E0B' }}>৳{Number(tr.price).toLocaleString()}</strong>
                                                    </p>
                                                </div>
                                                <button
                                                    type="button"
                                                    onClick={() => handleDeleteResource('transports', tr.id, 'Transport')}
                                                    style={{ padding: '0.35rem 0.75rem', borderRadius: '8px', background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)', color: '#EF4444', fontSize: '0.8rem', cursor: 'pointer', flexShrink: 0 }}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-muted text-center py-6">No transports linked to {detail.name} yet.</p>
                                )}
                            </div>
                        )}
                    </>
                )}
            </div>
        </dialog>
    );
};

export default DestinationDetailsModal;
