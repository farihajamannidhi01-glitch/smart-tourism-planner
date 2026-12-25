import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { BUDGET_TIERS } from '../../constants/filters';

const PackageList = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [packages, setPackages] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);

    // Filters State
    const [filters, setFilters] = useState({
        destination_id: '',
        price_range: '',
        max_price: '',
        difficulty: '',
    });

    const fetchPackages = async () => {
        setLoading(true);
        try {
            const params = { per_page: 100 };
            if (filters.destination_id) params.destination_id = filters.destination_id;
            if (filters.price_range) params.price_range = filters.price_range;
            if (filters.max_price) params.max_price = filters.max_price;
            if (filters.difficulty) params.difficulty = filters.difficulty;

            const response = await api.get('/packages', { params });
            const pkgData = response.data.data || response.data;
            setPackages(Array.isArray(pkgData) ? pkgData : []);
        } catch (error) {
            console.error('Error fetching packages', error);
            toast.error('Failed to load travel packages');
        } finally {
            setLoading(false);
        }
    };

    const fetchDestinations = async () => {
        try {
            const response = await api.get('/destinations', { params: { per_page: 100 } });
            const destData = response.data.data || response.data;
            setDestinations(Array.isArray(destData) ? destData : []);
        } catch (error) {
            console.error('Error fetching destinations', error);
        }
    };

    useEffect(() => {
        fetchPackages();
    }, [filters]);

    useEffect(() => {
        fetchDestinations();
    }, []);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const handleBookPackage = (pkg) => {
        if (!user) {
            toast.warning('Please log in to book a package');
            navigate('/login');
            return;
        }
        // Direct to Trip Planner with package selection preloaded
        navigate(`/trip-planner?package_id=${pkg.id}&destination_id=${pkg.destination_id}`);
    };

    return (
        <div className="section-container page-padding">
            <header className="page-header text-center mb-10">
                <h1 className="hero-title text-center">Exclusive Travel Packages</h1>
                <p className="section-subtitle text-center">Handcrafted itineraries and fully guided tours with premium benefits</p>
            </header>

            {/* Filters Bar */}
            <div className="filters-bar card-glass p-6 mb-10">
                <div className="grid grid-4 gap-6">
                    <div className="form-group mb-0">
                        <label>Filter by Destination</label>
                        <select
                            name="destination_id"
                            className="form-control"
                            value={filters.destination_id}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Destinations</option>
                            {destinations.map(dest => (
                                <option key={dest.id} value={dest.id}>{dest.name}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group mb-0">
                        <label>Budget Tier</label>
                        <select
                            name="price_range"
                            className="form-control"
                            value={filters.price_range}
                            onChange={handleFilterChange}
                        >
                            <option value="">All Budgets</option>
                            {BUDGET_TIERS.map(tier => (
                                <option key={tier.value} value={tier.value}>{tier.label}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group mb-0">
                        <label>Max Price (BDT)</label>
                        <input
                            type="number"
                            name="max_price"
                            className="form-control"
                            placeholder="e.g. 15000"
                            value={filters.max_price}
                            onChange={handleFilterChange}
                        />
                    </div>

                    <div className="form-group mb-0">
                        <label>Difficulty</label>
                        <select
                            name="difficulty"
                            className="form-control"
                            value={filters.difficulty}
                            onChange={handleFilterChange}
                        >
                            <option value="">Any Difficulty</option>
                            <option value="easy">Easy (Relaxing)</option>
                            <option value="moderate">Moderate (Some trekking)</option>
                            <option value="hard">Hard (Adventure/Hike)</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Packages Grid */}
            {loading ? (
                <div className="flex-center py-20">
                    <div className="spinner"></div>
                </div>
            ) : packages.length === 0 ? (
                <div className="text-center py-20 card-glass">
                    <p className="text-muted">No travel packages found matching your criteria.</p>
                </div>
            ) : (
                <div className="grid grid-3">
                    {packages.map((pkg) => (
                        <motion.div
                            key={pkg.id}
                            whileHover={{ y: -8 }}
                            className="card card-glass"
                        >
                            <div className="card-image-wrapper">
                                <img
                                    src={pkg.image || 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80'}
                                    alt={pkg.name}
                                    className="card-image"
                                />
                                <span className="card-badge bg-gold">৳{Number(pkg.price).toLocaleString()}</span>
                            </div>
                            <div className="card-body">
                                <h3 className="card-title mb-2 text-teal">{pkg.name}</h3>
                                <p className="text-muted text-xs mb-3">📍 Destination: {pkg.destination?.name || 'Bangladesh'}</p>
                                
                                <div className="flex justify-between items-center mb-4 text-xs text-muted">
                                    <span>⏱ Duration: {pkg.duration_days} Days</span>
                                    <span className="badge-small bg-navy-3">{pkg.difficulty?.toUpperCase() || 'EASY'}</span>
                                </div>

                                <p className="card-desc mb-6">{pkg.description}</p>

                                <div className="border-t border-navy-3 pt-4 mb-4">
                                    <h4 className="text-xs font-semibold text-muted mb-2">Package Inclusions:</h4>
                                    <ul className="text-xs text-muted space-y-1">
                                        {pkg.inclusions && pkg.inclusions.slice(0, 3).map((inc, i) => (
                                            <li key={i}>✓ {inc}</li>
                                        ))}
                                    </ul>
                                </div>

                                <button
                                    onClick={() => handleBookPackage(pkg)}
                                    className="btn btn-gold w-full text-center"
                                >
                                    Book / Plan Now
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default PackageList;
