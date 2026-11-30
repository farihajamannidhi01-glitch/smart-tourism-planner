import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';

const Wishlist = () => {
    const [wishlistItems, setWishlistItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchWishlist = async () => {
        setLoading(true);
        try {
            const response = await api.get('/wishlist');
            setWishlistItems(response.data || []);
        } catch (error) {
            console.error('Error fetching wishlist', error);
            toast.error('Failed to load wishlist items');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchWishlist();
    }, []);

    const handleRemove = async (destId) => {
        try {
            await api.post('/wishlist/toggle', { destination_id: destId });
            setWishlistItems(wishlistItems.filter(item => item.destination_id !== destId));
            toast.info('Removed from wishlist');
        } catch (error) {
            toast.error('Failed to remove item');
        }
    };

    return (
        <div className="section-container page-padding">
            <header className="page-header text-center mb-10">
                <h1 className="hero-title text-center">Your Wishlist</h1>
                <p className="section-subtitle text-center">Explore your saved places and plan your trip to them</p>
            </header>

            {loading ? (
                <div className="flex-center py-20">
                    <div className="spinner"></div>
                </div>
            ) : wishlistItems.length === 0 ? (
                <div className="text-center py-20 card-glass max-w-lg mx-auto">
                    <h3 className="text-xl mb-4 text-white">Your wishlist is empty</h3>
                    <p className="text-muted mb-6">Explore destinations and add them to your wishlist to plan future trips.</p>
                    <Link to="/destinations" className="btn btn-teal">Browse Destinations</Link>
                </div>
            ) : (
                <div className="grid grid-3">
                    {wishlistItems.map((item) => {
                        const dest = item.destination;
                        if (!dest) return null;
                        return (
                            <motion.div
                                key={item.id}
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
                                        onClick={() => handleRemove(dest.id)}
                                        className="wishlist-heart-btn liked"
                                    >
                                        ♥
                                    </button>
                                </div>
                                <div className="card-body">
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="card-title">{dest.name}</h3>
                                        <div className="rating-star">★ {Number(dest.average_rating || 5).toFixed(1)}</div>
                                    </div>
                                    <p className="card-text text-muted mb-4">{dest.location}</p>
                                    
                                    <div className="flex gap-2">
                                        <Link to={`/destinations/${dest.id}`} className="btn btn-glass w-full text-center">
                                            View Details
                                        </Link>
                                        <Link
                                            to={`/trip-planner?destination_id=${dest.id}`}
                                            className="btn btn-teal w-full text-center"
                                        >
                                            Plan Trip
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

export default Wishlist;
