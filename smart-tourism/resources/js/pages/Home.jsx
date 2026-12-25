import React, { useState, useEffect, useId } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api/axios';
import { DESTINATION_CATEGORIES, BUDGET_TIERS, matchesBudgetTier } from '../constants/filters';

const normalizeText = (text = '') =>
    String(text)
        .toLowerCase()
        .replace(/['\s]+/g, '')
        .replace(/[ou]/g, 'a');

const Home = () => {
    const navigate = useNavigate();
    const filterBaseId = useId();
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedBudget, setSelectedBudget] = useState('');
    const [destinations, setDestinations] = useState([]);
    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [destRes, pkgRes] = await Promise.all([
                    api.get('/destinations', { params: { per_page: 100, with_details: 1 } }),
                    api.get('/packages', { params: { per_page: 100 } }),
                ]);
                const destData = destRes.data.data || destRes.data;
                const pkgData = pkgRes.data.data || pkgRes.data;
                setDestinations(Array.isArray(destData) ? destData : []);
                setPackages(Array.isArray(pkgData) ? pkgData : []);
            } catch (error) {
                console.error('Error fetching home data', error);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            const el = document.getElementById('all-destinations');
            el?.scrollIntoView({ behavior: 'smooth' });
        } else {
            navigate('/destinations');
        }
    };

    const normQuery = normalizeText(searchQuery.trim());

    const filteredDestinations = destinations.filter((dest) => {
        if (selectedCategory && dest.category !== selectedCategory) return false;
        if (!matchesBudgetTier(selectedBudget, dest.min_price, dest.max_price)) return false;
        if (!normQuery) return true;
        const haystack = normalizeText(
            `${dest.name} ${dest.location} ${dest.country} ${dest.category} ${dest.description}`
        );
        return haystack.includes(normQuery);
    });

    const filteredPackages = packages.filter((pkg) => {
        const pkgDest = pkg.destination;
        if (selectedCategory && pkgDest?.category !== selectedCategory) return false;
        if (!matchesBudgetTier(selectedBudget, pkg.price, pkg.price)) return false;
        if (!normQuery) return true;
        const haystack = normalizeText(
            `${pkg.name} ${pkg.description} ${pkgDest?.name || ''} ${pkgDest?.location || ''}`
        );
        return haystack.includes(normQuery);
    });

    return (
        <div className="home-page">
            {/* Hero Section */}
            <header className="hero-section" style={{ position: 'relative', overflow: 'hidden' }}>
                <div className="hero-overlay" style={{ backgroundColor: 'rgba(5, 11, 20, 0.7)' }}></div>
                <div className="hero-content" style={{ zIndex: 2, padding: '2rem', maxWidth: '800px', margin: '0 auto' }}>
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="hero-title"
                    >
                        Explore The Beauty of <span className="text-teal">Bangladesh</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hero-subtitle"
                        style={{ fontSize: '1.2rem', color: '#e2e8f0', marginBottom: '2.5rem', textShadow: '0 2px 4px rgba(0,0,0,0.5)' }}
                    >
                        Discover breathtaking destinations, plan custom trips, check real-time budgets, and join groups of like-minded explorers.
                    </motion.p>

                    {/* Search Bar */}
                    <motion.form
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        onSubmit={handleSearch}
                        className="hero-search-form card-glass"
                    >
                        <input
                            type="search"
                            aria-label="Search destinations or packages"
                            placeholder="Search Bandarban, Sundarban, Rangamati, Cox's Bazar..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="hero-search-input"
                        />
                        <button type="submit" className="btn btn-teal hero-search-btn">
                            Search
                        </button>
                    </motion.form>
                </div>
            </header>

            {/* All Destinations Section */}
            <section id="all-destinations" className="section-container">
                <div className="section-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h2 className="section-title">All Destinations ({filteredDestinations.length})</h2>
                        <p className="section-subtitle" style={{ marginBottom: 0 }}>
                            Every place and custom destination from your dashboard with budgets &amp; packages
                        </p>
                    </div>
                    <Link to="/destinations" className="btn btn-glass">Browse Directory</Link>
                </div>

                {/* Place Type & Budget Filters */}
                <search className="filters-bar card-glass p-6 mb-8" style={{ display: 'block', marginTop: '1.5rem' }}>
                    <div className="grid grid-3 gap-6">
                        <div className="form-group mb-0">
                            <label htmlFor={`${filterBaseId}-search`} className="form-label">Search Place</label>
                            <input
                                id={`${filterBaseId}-search`}
                                type="search"
                                className="form-control"
                                placeholder="e.g. Bandarban, Sundarbans, Rangamati..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <div className="form-group mb-0">
                            <label htmlFor={`${filterBaseId}-cat`} className="form-label">Place Category</label>
                            <select
                                id={`${filterBaseId}-cat`}
                                className="form-control"
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                            >
                                <option value="">All Place Types</option>
                                {DESTINATION_CATEGORIES.map((cat) => (
                                    <option key={cat.value} value={cat.value}>{cat.label}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group mb-0">
                            <label htmlFor={`${filterBaseId}-budget`} className="form-label">Budget Range</label>
                            <select
                                id={`${filterBaseId}-budget`}
                                className="form-control"
                                value={selectedBudget}
                                onChange={(e) => setSelectedBudget(e.target.value)}
                            >
                                <option value="">All Budgets</option>
                                {BUDGET_TIERS.map((tier) => (
                                    <option key={tier.value} value={tier.value}>{tier.label}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                </search>

                {loading ? (
                    <div className="flex-center py-10">
                        <div className="spinner"></div>
                    </div>
                ) : filteredDestinations.length === 0 ? (
                    <div className="text-center py-12 card-glass" style={{ marginBottom: '2rem' }}>
                        <p className="text-muted">No destinations match those filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-3">
                        {filteredDestinations.map((dest) => {
                            const pkgCount = dest.packages_count ?? dest.packages?.length ?? 0;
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
                                    </div>
                                    <div className="card-body">
                                        <div className="flex justify-between items-center mb-2">
                                            <h3 className="card-title">{dest.name}</h3>
                                            <div className="rating-star">★ {Number(dest.average_rating || 5).toFixed(1)}</div>
                                        </div>
                                        <p className="card-text text-muted mb-2">{dest.location}</p>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', fontSize: '0.85rem' }}>
                                            <span style={{ color: '#F59E0B', fontWeight: '600' }}>
                                                ৳{Number(dest.min_price || 0).toLocaleString()} – ৳{Number(dest.max_price || 0).toLocaleString()}
                                            </span>
                                            <span style={{ color: '#14B8A6', fontWeight: '600' }}>
                                                📦 {pkgCount} {pkgCount === 1 ? 'Package' : 'Packages'}
                                            </span>
                                        </div>
                                        <p className="card-desc mb-4">{dest.description.substring(0, 100)}...</p>
                                        <Link to={`/destinations/${dest.id}`} className="btn btn-teal w-full text-center">
                                            Explore Details
                                        </Link>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Features Spotlight */}
            <section className="bg-navy-darker py-16">
                <div className="section-container">
                    <h2 className="section-title text-center mb-12">Smart Travel System Features</h2>
                    <div className="grid grid-3 gap-8">
                        <div className="feature-card card-glass">
                            <div className="feature-icon text-teal">✈</div>
                            <h3>Custom Trip Planner</h3>
                            <p>Design your detailed day-by-day itineraries, add specific hotels, transports, and packages in one view.</p>
                        </div>
                        <div className="feature-card card-glass">
                            <div className="feature-icon text-gold">💵</div>
                            <h3>Smart Budget Calculator</h3>
                            <p>Calculate your trip expenditures instantly, accounting for hotel rooms, transports, packages, and custom items.</p>
                        </div>
                        <div className="feature-card card-glass">
                            <div className="feature-icon text-teal">👥</div>
                            <h3>Tour Group Finder</h3>
                            <p>Connect and travel together! Create or join active tourist groups, chat with co-travelers, and share the journey.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* All Travel Packages */}
            <section className="section-container">
                <div className="section-header" style={{ flexWrap: 'wrap', gap: '1rem' }}>
                    <div>
                        <h2 className="section-title">All Travel Packages ({filteredPackages.length})</h2>
                        <p className="section-subtitle" style={{ marginBottom: 0 }}>
                            Budget-friendly to luxury packages across all destinations
                        </p>
                    </div>
                    <Link to="/packages" className="btn btn-glass">Filter Packages</Link>
                </div>

                {loading ? (
                    <div className="flex-center py-10">
                        <div className="spinner"></div>
                    </div>
                ) : filteredPackages.length === 0 ? (
                    <div className="text-center py-12 card-glass" style={{ marginTop: '1.5rem' }}>
                        <p className="text-muted">No travel packages match those filters.</p>
                    </div>
                ) : (
                    <div className="grid grid-3" style={{ marginTop: '1.5rem' }}>
                        {filteredPackages.map((pkg) => (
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
                                    <h3 className="card-title mb-2">{pkg.name}</h3>
                                    {pkg.destination && (
                                        <p className="text-teal text-xs font-semibold mb-2">
                                            📍 {pkg.destination.name}
                                        </p>
                                    )}
                                    <div className="flex gap-4 text-xs text-muted mb-4">
                                        <span>⏱ {pkg.duration_days} Days</span>
                                        <span>👥 Max {pkg.max_capacity} people</span>
                                        <span style={{ textTransform: 'capitalize' }}>⚡ {pkg.difficulty}</span>
                                    </div>
                                    <p className="card-desc mb-4">{pkg.description.substring(0, 100)}...</p>
                                    <Link
                                        to={`/trip-planner?package_id=${pkg.id}&destination_id=${pkg.destination_id}`}
                                        className="btn btn-gold w-full text-center"
                                    >
                                        Book Package
                                    </Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
};

export default Home;
