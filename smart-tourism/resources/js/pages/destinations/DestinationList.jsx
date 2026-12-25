import React, { useState, useEffect, useId } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';
import DestinationFormModal from '../../components/DestinationFormModal';
import { DESTINATION_CATEGORIES, BUDGET_TIERS } from '../../constants/filters';

const DestinationList = () => {
    const { user } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);

    const [filters, setFilters] = useState({
        search: searchParams.get('search') || '',
        category: searchParams.get('category') || '',
        price_range: searchParams.get('price_range') || '',
    });

    const [wishlistIds, setWishlistIds] = useState([]);
    const [showAddModal, setShowAddModal] = useState(false);
    const filterBaseId = useId();

    const categories = DESTINATION_CATEGORIES;
    const priceRanges = BUDGET_TIERS;

    const fetchDestinations = async () => {
        setLoading(true);
        try {
            const params = { per_page: 100 };
            if (filters.search) params.q = filters.search;
            if (filters.category) params.category = filters.category;
            if (filters.price_range) params.price_range = filters.price_range;
            
            const response = await api.get('/destinations', { params });
            const destData = response.data.data || response.data;
            setDestinations(Array.isArray(destData) ? destData : []);
        } catch (error) {
            console.error('Error fetching destinations', error);
            toast.error('Failed to load destinations');
        } finally {
            setLoading(false);
        }
    };

    const fetchWishlist = async () => {
        if (!user) return;
        try {
            const response = await api.get('/wishlist');
            setWishlistIds(response.data.map(item => item.destination_id));
        } catch (error) {
            console.error('Error fetching wishlist', error);
        }
    };

    useEffect(() => {
        fetchDestinations();
        fetchWishlist();
    }, [filters]);

    const handleFilterChange = (e) => {
        const { name, value } = e.target;
        const newFilters = { ...filters, [name]: value };
        setFilters(newFilters);
        
        // Update URL search parameters
        const newParams = {};
        if (newFilters.search) newParams.search = newFilters.search;
        if (newFilters.category) newParams.category = newFilters.category;
        if (newFilters.price_range) newParams.price_range = newFilters.price_range;
        setSearchParams(newParams);
    };

    const handleWishlistToggle = async (destId) => {
        if (!user) {
            toast.warning('Please log in to manage your wishlist');
            return;
        }
        try {
            const response = await api.post('/wishlist/toggle', { destination_id: destId });
            if (response.data.wishlisted) {
                setWishlistIds([...wishlistIds, destId]);
                toast.success('Added to wishlist!');
            } else {
                setWishlistIds(wishlistIds.filter(id => id !== destId));
                toast.info('Removed from wishlist');
            }
        } catch (error) {
            toast.error('Failed to update wishlist');
        }
    };

    return (
        <div className="section-container page-padding">
            <header className="page-header text-center mb-10">
                <h1 className="hero-title text-center">Breathtaking Destinations</h1>
                <p className="section-subtitle text-center">Explore Bangladesh's most premium cities, hills, and islands</p>
                {user?.role === 'admin' && (
                    <div style={{ marginTop: '1rem' }}>
                        <button
                            type="button"
                            className="btn btn-teal"
                            onClick={() => setShowAddModal(true)}
                        >
                            + Add Destination
                        </button>
                    </div>
                )}
            </header>

            {/* Filters Bar */}
            <search className="filters-bar card-glass p-6 mb-10" style={{ display: 'block' }}>
                <div className="grid grid-3 gap-6">
                    <div className="form-group mb-0">
                        <label htmlFor={`${filterBaseId}-search`} className="form-label">Search Name / Location</label>
                        <input
                            id={`${filterBaseId}-search`}
                            type="search"
                            name="search"
                            className="form-control"
                            placeholder="e.g. Cox's Bazar..."
                            value={filters.search}
                            onChange={handleFilterChange}
                        />
                    </div>

                    <div className="form-group mb-0">
                        <label htmlFor={`${filterBaseId}-category`} className="form-label">Category</label>
                        <select
                            id={`${filterBaseId}-category`}
                            name="category"
                            className="form-control"
                            value={filters.category}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Categories</option>
                            {categories.map(cat => (
                                <option key={cat.value} value={cat.value}>{cat.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group mb-0">
                        <label htmlFor={`${filterBaseId}-budget`} className="form-label">Budget Range</label>
                        <select
                            id={`${filterBaseId}-budget`}
                            name="price_range"
                            className="form-control"
                            value={filters.price_range}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Budgets</option>
                            {priceRanges.map(pr => (
                                <option key={pr.value} value={pr.value}>{pr.label}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </search>

            {/* Destination Grid */}
            {loading ? (
                <div className="flex-center py-20">
                    <div className="spinner"></div>
                </div>
            ) : destinations.length === 0 ? (
                <div className="text-center py-20 card-glass">
                    <p className="text-muted">No destinations found matching your filters.</p>
                </div>
            ) : (
                <div className="grid grid-3">
                    {destinations.map((dest) => {
                        const isWishlisted = wishlistIds.includes(dest.id);
                        return (
                            <motion.div
                                key={dest.id}
                                whileHover={{ y: -8 }}
                                className="card card-glass"
                            >
                                <div className="card-image-wrapper">
                                    <img
                                        src={dest.image || 'https://images.unsplash.com/photo-1583262648892-d0141c214d9f?auto=format&fit=crop&w=600&q=80'}
                                        alt={dest.name}
                                        className="card-image"
                                    />
                                    <span className="card-badge bg-teal">{dest.category}</span>
                                    
                                    <button
                                        type="button"
                                        onClick={() => handleWishlistToggle(dest.id)}
                                        className={`wishlist-heart-btn ${isWishlisted ? 'liked' : ''}`}
                                    >
                                        ♥
                                    </button>
                                </div>
                                <div className="card-body">
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="card-title">{dest.name}</h3>
                                        <div className="rating-star">★ {Number(dest.average_rating || 5).toFixed(1)}</div>
                                    </div>
                                    <p className="card-text text-muted mb-3">{dest.location}</p>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-gold font-semibold">
                                            {(dest.min_price || dest.max_price)
                                                ? `৳${Number(dest.min_price || 0).toLocaleString()} – ৳${Number(dest.max_price || 0).toLocaleString()}`
                                                : `${dest.price_range || 'Flexible'} Budget`}
                                        </span>
                                    </div>
                                    <p className="card-desc mb-4">{dest.description.substring(0, 120)}...</p>
                                    <Link to={`/destinations/${dest.id}`} className="btn btn-teal w-full text-center">
                                        Explore Details
                                    </Link>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}

            <DestinationFormModal
                isOpen={showAddModal}
                onClose={() => setShowAddModal(false)}
                onSaved={() => fetchDestinations()}
            />
        </div>
    );
};

export default DestinationList;
