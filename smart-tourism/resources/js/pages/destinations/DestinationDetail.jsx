import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';
import WeatherWidget from '../../components/WeatherWidget';
import MapViewer from '../../components/MapViewer';

const DestinationDetail = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [destination, setDestination] = useState(null);
    const [loading, setLoading] = useState(true);

    // Review Form State
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    const fetchDestinationDetails = async () => {
        try {
            const response = await api.get(`/destinations/${id}`);
            setDestination(response.data);
        } catch (error) {
            console.error('Error fetching destination details', error);
            toast.error('Destination details not found');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDestinationDetails();
    }, [id]);

    const handleReviewSubmit = async (e) => {
        e.preventDefault();
        if (!comment.trim()) {
            toast.error('Please enter a comment');
            return;
        }

        setSubmittingReview(true);
        try {
            await api.post(`/destinations/${id}/reviews`, { rating, comment });
            toast.success('Review posted successfully!');
            setComment('');
            setRating(5);
            fetchDestinationDetails(); // Reload to get updated reviews and avg rating
        } catch (error) {
            console.error('Error submitting review', error);
            toast.error(error.response?.data?.message || 'Failed to submit review');
        } finally {
            setSubmittingReview(false);
        }
    };

    if (loading) {
        return (
            <div className="flex-center py-20">
                <div className="spinner"></div>
            </div>
        );
    }

    if (!destination) {
        return (
            <div className="section-container text-center py-20">
                <h2 className="text-muted">Destination not found</h2>
                <Link to="/destinations" className="btn btn-teal mt-4">Back to Destinations</Link>
            </div>
        );
    }

    return (
        <div className="destination-detail-page page-padding">
            {/* Header Banner */}
            <div className="detail-hero" style={{ backgroundImage: `url(${destination.image || 'https://images.unsplash.com/photo-1583262648892-d0141c214d9f?auto=format&fit=crop&w=1200&q=80'})` }}>
                <div className="detail-hero-overlay"></div>
                <div className="detail-hero-content">
                    <span className="card-badge bg-teal mb-4 inline-block">{destination.category.toUpperCase()}</span>
                    <h1>{destination.name}</h1>
                    <p className="detail-location">📍 {destination.location}</p>
                </div>
            </div>

            <div className="section-container grid grid-3 gap-8 mt-12">
                {/* Main Details (Left 2 Columns) */}
                <div className="col-span-2">
                    <div className="card-glass p-8 mb-8">
                        <h2 className="detail-section-title">About the Destination</h2>
                        <p className="detail-desc mb-6">{destination.description}</p>
                        
                        {destination.highlights && destination.highlights.length > 0 && (
                            <div className="mb-6">
                                <h3>Highlights</h3>
                                <ul className="highlights-list">
                                    {destination.highlights.map((hl, idx) => (
                                        <li key={idx}>✨ {hl}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {destination.best_time_to_visit && destination.best_time_to_visit.length > 0 && (
                            <div>
                                <h3>Best Time to Visit</h3>
                                <p className="text-muted">{destination.best_time_to_visit.join(', ')}</p>
                            </div>
                        )}
                    </div>

                    {/* Interactive Map */}
                    <div className="mb-8">
                        <h2 className="detail-section-title">Explore on Map</h2>
                        <MapViewer location={destination.location} destinationName={destination.name} />
                    </div>

                    {/* Travel Packages */}
                    <div className="mb-8">
                        <h2 className="detail-section-title">Available Travel Packages</h2>
                        {destination.packages && destination.packages.length > 0 ? (
                            <div className="grid grid-2 gap-6">
                                {destination.packages.map((pkg) => (
                                    <div key={pkg.id} className="card-glass p-6 flex flex-col justify-between">
                                        <div>
                                            <h3 className="text-lg font-semibold text-teal mb-2">{pkg.name}</h3>
                                            <p className="text-muted text-sm mb-4">{pkg.description}</p>
                                            <div className="text-xs text-muted mb-4">
                                                <span>⏱ {pkg.duration_days} Days</span>
                                                <span className="ml-4">👥 Max {pkg.max_capacity} people</span>
                                            </div>
                                        </div>
                                        <div className="flex justify-between items-center mt-4 border-t border-navy-3 pt-4">
                                            <span className="text-gold font-bold">${pkg.price}</span>
                                            <Link to="/trip-planner" className="btn btn-teal btn-sm">Select to Plan</Link>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted p-4 card-glass">No packages available right now for this destination.</p>
                        )}
                    </div>

                    {/* Hotels */}
                    <div className="mb-8">
                        <h2 className="detail-section-title">Recommended Hotels</h2>
                        {destination.hotels && destination.hotels.length > 0 ? (
                            <div className="grid grid-2 gap-6">
                                {destination.hotels.map((hotel) => (
                                    <div key={hotel.id} className="card-glass p-6">
                                        <h3 className="text-lg font-semibold mb-2">{hotel.name}</h3>
                                        <p className="text-xs text-muted mb-3">📍 {hotel.address}</p>
                                        <div className="flex gap-2 mb-4">
                                            {hotel.amenities && hotel.amenities.map((am, idx) => (
                                                <span key={idx} className="badge-small">{am}</span>
                                            ))}
                                        </div>
                                        <div className="flex justify-between items-center border-t border-navy-3 pt-4">
                                            <span className="text-gold font-bold">${hotel.price_per_night} / night</span>
                                            <span className="rating-star">★ {hotel.rating}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p className="text-muted p-4 card-glass">No hotel recommendations found for this destination.</p>
                        )}
                    </div>

                    {/* Transport */}
                    <div className="mb-8">
                        <h2 className="detail-section-title">Available Transport Options</h2>
                        {destination.transports && destination.transports.length > 0 ? (
                            <div className="card-glass p-6">
                                <table className="w-full text-left">
                                    <thead>
                                        <tr className="border-b border-navy-3 text-muted text-sm">
                                            <th className="pb-3">Provider</th>
                                            <th className="pb-3">Type</th>
                                            <th className="pb-3">From</th>
                                            <th className="pb-3">Price</th>
                                            <th className="pb-3">Schedules</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {destination.transports.map((trans) => (
                                            <tr key={trans.id} className="border-b border-navy-3/50 text-sm">
                                                <td className="py-4 font-semibold">{trans.provider_name}</td>
                                                <td className="py-4 text-teal">{trans.type.toUpperCase()}</td>
                                                <td className="py-4 text-muted">{trans.from_location}</td>
                                                <td className="py-4 text-gold font-bold">${trans.price}</td>
                                                <td className="py-4">
                                                    {trans.schedule && trans.schedule.map((s, idx) => (
                                                        <span key={idx} className="badge-small mr-1">{s}</span>
                                                    ))}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-muted p-4 card-glass">No transportation records found for this destination.</p>
                        )}
                    </div>
                </div>

                {/* Right Column (Weather, Reviews) */}
                <div className="col-span-1">
                    <div className="mb-6">
                        <WeatherWidget location={destination.location} />
                    </div>

                    <div className="card-glass p-6 mb-6">
                        <h3 className="text-xl font-semibold mb-4">Reviews & Ratings</h3>
                        <div className="flex items-center gap-4 mb-6">
                            <span className="text-4xl font-bold text-teal">{Number(destination.average_rating || 5).toFixed(1)}</span>
                            <div>
                                <div className="rating-star">★★★★★</div>
                                <p className="text-xs text-muted">Based on {destination.reviews_count} reviews</p>
                            </div>
                        </div>

                        {/* Add Review Form */}
                        {user ? (
                            <form onSubmit={handleReviewSubmit} className="review-form border-t border-navy-3 pt-6">
                                <h4 className="mb-4">Leave a Review</h4>
                                <div className="form-group">
                                    <label>Rating</label>
                                    <select
                                        className="form-control"
                                        value={rating}
                                        onChange={(e) => setRating(Number(e.target.value))}
                                    >
                                        <option value="5">5 Stars — Excellent</option>
                                        <option value="4">4 Stars — Good</option>
                                        <option value="3">3 Stars — Average</option>
                                        <option value="2">2 Stars — Poor</option>
                                        <option value="1">1 Star — Horrible</option>
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Comment</label>
                                    <textarea
                                        rows="3"
                                        className="form-control"
                                        placeholder="Share your travel experience..."
                                        value={comment}
                                        onChange={(e) => setComment(e.target.value)}
                                        required
                                    ></textarea>
                                </div>
                                <button
                                    type="submit"
                                    className="btn btn-teal w-full"
                                    disabled={submittingReview}
                                >
                                    {submittingReview ? 'Submitting...' : 'Post Review'}
                                </button>
                            </form>
                        ) : (
                            <div className="text-center p-4 border-t border-navy-3 mt-4">
                                <p className="text-sm text-muted">You must be logged in to write a review.</p>
                                <Link to="/login" className="btn btn-glass btn-sm mt-3 w-full">Log In Now</Link>
                            </div>
                        )}
                    </div>

                    {/* Review List */}
                    <div className="review-list">
                        {destination.reviews && destination.reviews.length > 0 ? (
                            destination.reviews.map((rev) => (
                                <div key={rev.id} className="card-glass p-5 mb-4 text-sm">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="font-semibold text-teal">{rev.user?.name || 'Explorer'}</span>
                                        <span className="text-gold">{'★'.repeat(rev.rating)}</span>
                                    </div>
                                    <p className="text-muted leading-relaxed">{rev.comment}</p>
                                    <span className="text-xs text-muted block mt-2">
                                        {new Date(rev.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                            ))
                        ) : (
                            <p className="text-muted text-center py-6 card-glass">No reviews yet. Be the first to add one!</p>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DestinationDetail;
