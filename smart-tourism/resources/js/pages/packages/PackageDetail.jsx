import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';

const PackageDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [pkg, setPkg] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPackage = async () => {
            try {
                const res = await api.get(`/packages/${id}`);
                setPkg(res.data);
            } catch {
                toast.error('Package not found');
            } finally {
                setLoading(false);
            }
        };
        fetchPackage();
    }, [id]);

    const handleBook = () => {
        if (!user) {
            toast.warning('Please login to book this package');
            navigate('/login');
            return;
        }
        navigate(`/trip-planner?package_id=${pkg.id}&destination_id=${pkg.destination_id}`);
    };

    if (loading) return <div className="flex-center py-20"><div className="spinner"></div></div>;
    if (!pkg) return <div className="section-container text-center py-20"><h2 className="text-muted">Package not found</h2><Link to="/packages" className="btn btn-teal mt-4">Browse Packages</Link></div>;

    return (
        <div className="page-padding">
            {/* Hero Banner */}
            <div
                className="detail-hero"
                style={{ backgroundImage: `url(${pkg.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1200&q=80'})` }}
            >
                <div className="detail-hero-overlay"></div>
                <div className="detail-hero-content">
                    <span className="card-badge bg-gold mb-4 inline-block">
                        {pkg.difficulty?.toUpperCase() || 'EASY'}
                    </span>
                    <h1>{pkg.name}</h1>
                    <p className="detail-location">📍 {pkg.destination?.name || 'Bangladesh'}</p>
                </div>
            </div>

            <div className="section-container mt-12">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '2rem', alignItems: 'start' }}>

                    {/* Left: Details */}
                    <div>
                        {/* Overview */}
                        <div className="card-glass p-8 mb-8">
                            <h2 className="detail-section-title">Package Overview</h2>
                            <p className="detail-desc mb-6">{pkg.description}</p>

                            <div className="flex gap-8 flex-wrap">
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-teal">৳{pkg.price?.toLocaleString()}</div>
                                    <div className="text-xs text-muted mt-1">Per Person</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold text-gold">{pkg.duration_days}</div>
                                    <div className="text-xs text-muted mt-1">Days</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-3xl font-bold" style={{color:'var(--success)'}}>
                                        {pkg.max_capacity}
                                    </div>
                                    <div className="text-xs text-muted mt-1">Max People</div>
                                </div>
                            </div>
                        </div>

                        {/* Inclusions & Exclusions */}
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
                            {/* Inclusions */}
                            <div className="card-glass p-6">
                                <h3 className="text-lg font-semibold mb-4" style={{color:'var(--success)'}}>
                                    ✅ Package Includes
                                </h3>
                                {pkg.inclusions && pkg.inclusions.length > 0 ? (
                                    <ul className="space-y-2">
                                        {pkg.inclusions.map((item, i) => (
                                            <li key={i} className="flex gap-2 text-sm">
                                                <span style={{color:'var(--success)'}}>✓</span>
                                                <span className="text-muted">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-muted text-sm">Details not specified</p>
                                )}
                            </div>

                            {/* Exclusions */}
                            <div className="card-glass p-6">
                                <h3 className="text-lg font-semibold mb-4" style={{color:'var(--danger)'}}>
                                    ❌ Not Included
                                </h3>
                                {pkg.exclusions && pkg.exclusions.length > 0 ? (
                                    <ul className="space-y-2">
                                        {pkg.exclusions.map((item, i) => (
                                            <li key={i} className="flex gap-2 text-sm">
                                                <span style={{color:'var(--danger)'}}>✗</span>
                                                <span className="text-muted">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-muted text-sm">No exclusions listed</p>
                                )}
                            </div>
                        </div>

                        {/* Destination Info */}
                        {pkg.destination && (
                            <div className="card-glass p-6 mb-8">
                                <h3 className="detail-section-title">About the Destination</h3>
                                <p className="detail-desc">{pkg.destination.description}</p>
                                <Link
                                    to={`/destinations/${pkg.destination_id}`}
                                    className="btn btn-outline btn-sm mt-4"
                                >
                                    View Full Destination →
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Right: Booking Card */}
                    <div style={{ position: 'sticky', top: '86px' }}>
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="card-glass p-6"
                        >
                            <h3 className="text-xl font-semibold mb-1">Ready to Book?</h3>
                            <p className="text-muted text-sm mb-6">Plan your perfect trip with this package</p>

                            <div className="mb-6" style={{ borderTop: '1px solid var(--glass-border)', paddingTop: '1rem' }}>
                                <div className="flex justify-between mb-3">
                                    <span className="text-muted text-sm">Package Price</span>
                                    <span className="font-semibold">৳{pkg.price?.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between mb-3">
                                    <span className="text-muted text-sm">Duration</span>
                                    <span className="font-semibold">{pkg.duration_days} Days</span>
                                </div>
                                <div className="flex justify-between mb-3">
                                    <span className="text-muted text-sm">Difficulty</span>
                                    <span className="badge-small">{pkg.difficulty?.toUpperCase()}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-muted text-sm">Slots Available</span>
                                    <span className="font-semibold" style={{color:'var(--success)'}}>
                                        {pkg.max_capacity} people
                                    </span>
                                </div>
                            </div>

                            <button
                                onClick={() => navigate('/checkout', { state: { type: 'package', item: pkg } })}
                                className="btn btn-gold w-full mb-3"
                            >
                                🗓️ Book Now
                            </button>
                            <Link to="/packages" className="btn btn-outline w-full" style={{justifyContent:'center'}}>
                                ← Back to Packages
                            </Link>

                            {!user && (
                                <p className="text-xs text-muted text-center mt-4">
                                    Please <Link to="/login" className="text-teal">login</Link> to book
                                </p>
                            )}
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PackageDetail;
