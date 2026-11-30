import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const HotelList = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [hotels, setHotels] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ destination_id: '', star_rating: '' });

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [hotelRes, destRes] = await Promise.all([
                    api.get('/hotels'),
                    api.get('/destinations'),
                ]);
                setHotels(Array.isArray(hotelRes.data.data || hotelRes.data) ? (hotelRes.data.data || hotelRes.data) : []);
                setDestinations(Array.isArray(destRes.data.data || destRes.data) ? (destRes.data.data || destRes.data) : []);
            } catch {
                toast.error('Failed to load hotels');
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const filtered = hotels.filter(h => {
        if (filters.destination_id && String(h.destination_id) !== String(filters.destination_id)) return false;
        if (filters.star_rating && h.star_rating !== filters.star_rating) return false;
        return true;
    });

    const starRatings = ['1','2','3','4','5'];

    return (
        <div className="page-padding">
            {/* Header */}
            <div className="page-header mb-10">
                <div className="section-container text-center">
                    <span className="badge badge-teal mb-4">🏨 Accommodation</span>
                    <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
                        Hotels & Resorts
                    </h1>
                    <p className="text-muted">Discover the finest stays across Bangladesh's top destinations</p>
                </div>
            </div>

            <div className="section-container">
                {/* Filters */}
                <div className="card-glass filters-bar mb-8">
                    <div className="grid-3">
                        <div className="form-group mb-0">
                            <label>Filter by Destination</label>
                            <select
                                className="form-control"
                                value={filters.destination_id}
                                onChange={e => setFilters({ ...filters, destination_id: e.target.value })}
                            >
                                <option value="">All Destinations</option>
                                {destinations.map(d => (
                                    <option key={d.id} value={d.id}>{d.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group mb-0">
                            <label>Star Rating</label>
                            <select
                                className="form-control"
                                value={filters.star_rating}
                                onChange={e => setFilters({ ...filters, star_rating: e.target.value })}
                            >
                                <option value="">Any Rating</option>
                                {starRatings.map(s => (
                                    <option key={s} value={s}>{s} Star{s > 1 ? 's' : ''}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group mb-0 flex items-center" style={{ paddingTop: '1.5rem' }}>
                            <button
                                className="btn btn-outline w-full"
                                onClick={() => setFilters({ destination_id: '', star_rating: '' })}
                            >
                                Clear Filters
                            </button>
                        </div>
                    </div>
                </div>

                {/* Results count */}
                {!loading && (
                    <p className="text-muted text-sm mb-6">
                        Showing {filtered.length} hotel{filtered.length !== 1 ? 's' : ''}
                    </p>
                )}

                {/* Hotels Grid */}
                {loading ? (
                    <div className="flex-center py-20"><div className="spinner"></div></div>
                ) : filtered.length === 0 ? (
                    <div className="card-glass text-center py-20">
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🏨</div>
                        <p className="text-muted">No hotels found matching your criteria.</p>
                    </div>
                ) : (
                    <div className="grid-3">
                        {filtered.map(hotel => (
                            <motion.div
                                key={hotel.id}
                                whileHover={{ y: -6 }}
                                className="card card-glass"
                            >
                                {/* Hotel Image */}
                                <div className="card-image-wrapper">
                                    <img
                                        src={hotel.image || `https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80`}
                                        alt={hotel.name}
                                        className="card-image"
                                    />
                                    <span className="card-badge bg-gold">
                                        {'⭐'.repeat(Number(hotel.star_rating) || 3)}
                                    </span>
                                </div>

                                <div className="card-body">
                                    <h3 className="card-title mb-1">{hotel.name}</h3>
                                    <p className="text-muted text-xs mb-3">
                                        📍 {hotel.address || hotel.destination?.name}
                                    </p>

                                    {/* Amenities */}
                                    {hotel.amenities && hotel.amenities.length > 0 && (
                                        <div className="flex flex-wrap gap-1 mb-4">
                                            {hotel.amenities.slice(0, 4).map((am, i) => (
                                                <span key={i} className="badge-small">{am}</span>
                                            ))}
                                            {hotel.amenities.length > 4 && (
                                                <span className="badge-small">+{hotel.amenities.length - 4} more</span>
                                            )}
                                        </div>
                                    )}

                                    {/* Rating & Price */}
                                    <div className="flex justify-between items-center border-t pt-4">
                                        <div>
                                            <div className="rating-star text-sm">
                                                {'★'.repeat(Math.round(hotel.rating || 4))}
                                                {'☆'.repeat(5 - Math.round(hotel.rating || 4))}
                                            </div>
                                            <div className="text-xs text-muted">{hotel.rating || '4.0'} / 5.0</div>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-gold font-bold">
                                                ৳{hotel.price_per_night?.toLocaleString()}
                                            </div>
                                            <div className="text-xs text-muted">per night</div>
                                        </div>
                                    </div>

                                    {/* Contact & Book */}
                                    <div className="mt-4 pt-4 border-t border-navy-3">
                                        {hotel.phone && (
                                            <p className="text-xs text-muted mb-3">📞 {hotel.phone}</p>
                                        )}
                                        {user ? (
                                            <button 
                                                onClick={() => navigate('/checkout', { state: { type: 'hotel', item: hotel } })}
                                                className="btn btn-teal w-full"
                                            >
                                                Book Room
                                            </button>
                                        ) : (
                                            <Link to="/login" className="btn btn-glass w-full text-center block" style={{lineHeight: '2'}}>Login to Book</Link>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default HotelList;
