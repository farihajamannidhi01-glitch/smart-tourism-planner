import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const LocalShopList = () => {
    const [shops, setShops] = useState([]);
    const [loading, setLoading] = useState(true);
    const [typeFilter, setTypeFilter] = useState('all');

    useEffect(() => {
        const fetchShops = async () => {
            try {
                const res = await api.get('/local-shops');
                setShops(Array.isArray(res.data.data || res.data) ? (res.data.data || res.data) : []);
            } catch (error) {
                toast.error('Failed to load local shops');
            } finally {
                setLoading(false);
            }
        };
        fetchShops();
    }, []);

    const filteredShops = typeFilter === 'all' ? shops : shops.filter(s => s.type === typeFilter);

    const getIconForType = (type) => {
        if (type === 'restaurant') return '🍽️';
        if (type === 'handicraft') return '🏺';
        if (type === 'clothing') return '👗';
        return '🏪';
    };

    return (
        <div className="page-padding">
            <div className="page-header mb-10 text-center">
                <span className="badge badge-gold mb-4">🏪 Local Experiences</span>
                <h1 style={{ fontSize: '2.5rem', marginBottom: '0.75rem' }}>
                    Local Shops & Restaurants
                </h1>
                <p className="text-muted">Discover authentic local food and souvenirs</p>
            </div>

            <div className="section-container">
                <div className="flex justify-center gap-4 mb-8">
                    <button 
                        className={`btn ${typeFilter === 'all' ? 'btn-teal' : 'btn-outline'}`}
                        onClick={() => setTypeFilter('all')}
                    >
                        All
                    </button>
                    <button 
                        className={`btn ${typeFilter === 'restaurant' ? 'btn-teal' : 'btn-outline'}`}
                        onClick={() => setTypeFilter('restaurant')}
                    >
                        🍽️ Restaurants
                    </button>
                    <button 
                        className={`btn ${typeFilter === 'handicraft' ? 'btn-teal' : 'btn-outline'}`}
                        onClick={() => setTypeFilter('handicraft')}
                    >
                        🏺 Handicrafts
                    </button>
                    <button 
                        className={`btn ${typeFilter === 'clothing' ? 'btn-teal' : 'btn-outline'}`}
                        onClick={() => setTypeFilter('clothing')}
                    >
                        👗 Clothing
                    </button>
                </div>

                {loading ? (
                    <div className="flex-center py-20"><div className="spinner"></div></div>
                ) : filteredShops.length === 0 ? (
                    <div className="card-glass text-center py-20">
                        <p className="text-muted">No shops found for this category.</p>
                    </div>
                ) : (
                    <div className="grid grid-3 gap-6">
                        {filteredShops.map((shop) => (
                            <motion.div 
                                key={shop.id}
                                whileHover={{ y: -5 }}
                                className="card-glass p-0 overflow-hidden flex flex-col h-full"
                            >
                                <div 
                                    className="h-48 bg-navy-2 relative"
                                    style={{ 
                                        backgroundImage: `url(${shop.image || 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=600&q=80'})`,
                                        backgroundSize: 'cover',
                                        backgroundPosition: 'center'
                                    }}
                                >
                                    <div className="absolute top-4 left-4 badge bg-navy-1/90 backdrop-blur-sm border border-navy-3">
                                        {getIconForType(shop.type)} <span className="capitalize">{shop.type}</span>
                                    </div>
                                </div>
                                <div className="p-6 flex-1 flex flex-col">
                                    <h3 className="text-xl font-bold mb-2">{shop.name}</h3>
                                    <p className="text-sm text-muted mb-4">{shop.description}</p>
                                    <p className="text-xs text-muted mb-4">📍 {shop.address} ({shop.destination?.name})</p>
                                    
                                    <div className="mt-auto pt-4 border-t border-navy-3 flex justify-between items-center">
                                        <span className="rating-star">★ {shop.rating || '4.5'}</span>
                                        {shop.contact_number && (
                                            <span className="text-xs">📞 {shop.contact_number}</span>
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

export default LocalShopList;
