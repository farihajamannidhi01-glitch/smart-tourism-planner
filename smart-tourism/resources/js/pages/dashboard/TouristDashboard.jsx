import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import ExpenseTracker from './ExpenseTracker';

const TouristDashboard = () => {
    const { user, updateProfile } = useAuth();
    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    // Profile Settings Form State
    const [profileForm, setProfileForm] = useState({
        name: user?.name || '',
        phone: user?.phone || '',
        country: user?.country || '',
        bio: user?.bio || '',
    });
    const [updatingProfile, setUpdatingProfile] = useState(false);

    const fetchStats = async () => {
        try {
            const response = await api.get('/dashboard/tourist');
            setStats(response.data);
        } catch (error) {
            console.error('Error fetching tourist dashboard stats', error);
            toast.error('Failed to load dashboard data');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, []);

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setUpdatingProfile(true);
        try {
            await updateProfile(profileForm);
            toast.success('Profile updated successfully!');
        } catch (error) {
            toast.error(error);
        } finally {
            setUpdatingProfile(false);
        }
    };

    const handleCancelBooking = async (id) => {
        if (!confirm('Are you sure you want to cancel this booking?')) return;
        try {
            await api.delete(`/bookings/${id}`);
            toast.success('Booking cancelled successfully');
            fetchStats();
        } catch (error) {
            toast.error('Failed to cancel booking');
        }
    };

    if (loading) {
        return (
            <div className="flex-center py-20">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <div className="section-container page-padding">
            <header className="page-header mb-10 flex justify-between items-center">
                <div>
                    <h1 className="hero-title text-left">Welcome Back, {user?.name}!</h1>
                    <p className="section-subtitle text-left">Manage your travel itineraries, bookings, and wishlist</p>
                </div>
                <Link to="/trip-planner" className="btn btn-teal">Plan New Trip</Link>
            </header>

            {/* Stats Cards Row */}
            {stats && (
                <div className="grid grid-4 gap-6 mb-10">
                    <div className="card-glass p-6 text-center">
                        <span className="text-3xl">✈</span>
                        <h4 className="text-muted text-xs uppercase font-bold mt-2">Planned Trips</h4>
                        <p className="text-3xl font-extrabold text-teal mt-1">{stats.totalTrips}</p>
                    </div>
                    <div className="card-glass p-6 text-center">
                        <span className="text-3xl">🎫</span>
                        <h4 className="text-muted text-xs uppercase font-bold mt-2">Total Bookings</h4>
                        <p className="text-3xl font-extrabold text-gold mt-1">{stats.totalBookings}</p>
                    </div>
                    <div className="card-glass p-6 text-center">
                        <span className="text-3xl">💵</span>
                        <h4 className="text-muted text-xs uppercase font-bold mt-2">Total Spent</h4>
                        <p className="text-3xl font-extrabold text-teal mt-1">${stats.totalSpent}</p>
                    </div>
                    <div className="card-glass p-6 text-center">
                        <span className="text-3xl">♥</span>
                        <h4 className="text-muted text-xs uppercase font-bold mt-2">Wishlist Items</h4>
                        <p className="text-3xl font-extrabold text-gold mt-1">{stats.wishlistCount}</p>
                    </div>
                </div>
            )}

            {/* Tabs Navigation */}
            <div className="tabs-nav card-glass flex mb-8 p-2 gap-2" style={{overflowX: 'auto', whiteSpace: 'nowrap'}}>
                <button
                    className={`tab-btn px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'overview' ? 'bg-teal text-navy-dark shadow-lg' : 'hover:bg-navy-3'}`}
                    onClick={() => setActiveTab('overview')}
                >
                    📊 Overview
                </button>
                <button
                    className={`tab-btn px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'bookings' ? 'bg-teal text-navy-dark shadow-lg' : 'hover:bg-navy-3'}`}
                    onClick={() => setActiveTab('bookings')}
                >
                    🎫 Manage Bookings
                </button>
                <button
                    className={`tab-btn px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'expenses' ? 'bg-teal text-navy-dark shadow-lg' : 'hover:bg-navy-3'}`}
                    onClick={() => setActiveTab('expenses')}
                >
                    💵 Expense Tracker
                </button>
                <button
                    className={`tab-btn px-6 py-3 rounded-lg font-semibold transition-all ${activeTab === 'profile' ? 'bg-teal text-navy-dark shadow-lg' : 'hover:bg-navy-3'}`}
                    onClick={() => setActiveTab('profile')}
                >
                    ⚙️ Profile Settings
                </button>
            </div>

            {/* Tab Contents */}
            <div className="tab-content">
                {/* 1. OVERVIEW TAB */}
                {activeTab === 'overview' && (
                    <div className="grid grid-2 gap-8">
                        {/* Upcoming Trips */}
                        <div className="card-glass p-6">
                            <h3 className="text-lg font-bold mb-4 text-teal">Upcoming Planned Trips</h3>
                            {stats?.upcomingTrips && stats.upcomingTrips.length > 0 ? (
                                <div className="space-y-4">
                                    {stats.upcomingTrips.map((trip) => (
                                        <div key={trip.id} className="flex justify-between items-center border-b border-navy-3/50 pb-3">
                                            <div>
                                                <h4 className="font-semibold text-white">{trip.title}</h4>
                                                <p className="text-xs text-muted">📍 {trip.destination?.name} — {new Date(trip.start_date).toLocaleDateString()}</p>
                                            </div>
                                            <span className="badge-small bg-teal">Planned</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-10">
                                    <p className="text-muted text-sm mb-4">No upcoming trips planned yet.</p>
                                    <Link to="/trip-planner" className="btn btn-glass btn-sm">Create Trip Now</Link>
                                </div>
                            )}
                        </div>

                        {/* Recent Bookings Summary */}
                        <div className="card-glass p-6">
                            <h3 className="text-lg font-bold mb-4 text-gold">Recent Activity</h3>
                            {stats?.recentBookings && stats.recentBookings.length > 0 ? (
                                <div className="space-y-4">
                                    {stats.recentBookings.map((bk) => (
                                        <div key={bk.id} className="flex justify-between items-center border-b border-navy-3/50 pb-3">
                                            <div>
                                                <h4 className="font-semibold text-white">{bk.package?.name || bk.hotel?.name || 'Custom Booking'}</h4>
                                                <p className="text-xs text-muted">Price: ${bk.total_price} — travelers: {bk.travelers_count}</p>
                                            </div>
                                            <span className={`badge-small ${bk.status === 'confirmed' ? 'bg-teal' : bk.status === 'pending' ? 'bg-gold' : 'bg-red-500'}`}>
                                                {bk.status.toUpperCase()}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted text-center py-10 text-sm">No recent bookings recorded.</p>
                            )}
                        </div>
                    </div>
                )}

                {/* 2. BOOKINGS TAB */}
                {activeTab === 'bookings' && (
                    <div className="card-glass p-6">
                        <h3 className="text-lg font-bold mb-6 text-teal">Your Bookings Management</h3>
                        {stats?.recentBookings && stats.recentBookings.length > 0 ? (
                            <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-navy-3 text-muted text-sm">
                                        <th className="pb-3">Booking ID</th>
                                        <th className="pb-3">Details</th>
                                        <th className="pb-3">Total Cost</th>
                                        <th className="pb-3">Status</th>
                                        <th className="pb-3 text-right">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.recentBookings.map((bk) => (
                                        <tr key={bk.id} className="border-b border-navy-3/50 text-sm">
                                            <td className="py-4">BK-00{bk.id}</td>
                                            <td className="py-4">
                                                <p className="font-semibold text-white">{bk.package?.name || 'Custom Stay Plan'}</p>
                                                {bk.hotel && <p className="text-xs text-muted">🏨 Hotel: {bk.hotel.name}</p>}
                                            </td>
                                            <td className="py-4 text-gold font-bold">${bk.total_price}</td>
                                            <td className="py-4">
                                                <span className={`badge-small ${bk.status === 'confirmed' ? 'bg-teal' : bk.status === 'pending' ? 'bg-gold' : 'bg-red-500'}`}>
                                                    {bk.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td className="py-4 text-right">
                                                {bk.status !== 'cancelled' && (
                                                    <button
                                                        onClick={() => handleCancelBooking(bk.id)}
                                                        className="btn btn-sm btn-text text-red-500 hover:underline"
                                                    >
                                                        Cancel
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        ) : (
                            <p className="text-muted text-center py-10">No bookings available to manage.</p>
                        )}
                    </div>
                )}

                {/* 3. EXPENSE TRACKER TAB */}
                {activeTab === 'expenses' && (
                    <ExpenseTracker />
                )}

                {/* 4. PROFILE SETTINGS TAB */}
                {activeTab === 'profile' && (
                    <div className="card-glass p-8 max-w-2xl mx-auto">
                        <h3 className="text-lg font-bold mb-6 text-teal">Update Profile Settings</h3>
                        <form onSubmit={handleProfileSubmit} className="space-y-4">
                            <div className="form-group">
                                <label>Full Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={profileForm.name}
                                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="grid grid-2 gap-6">
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={profileForm.phone}
                                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Country</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={profileForm.country}
                                        onChange={(e) => setProfileForm({ ...profileForm, country: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label>Travel Bio</label>
                                <textarea
                                    rows="4"
                                    className="form-control"
                                    placeholder="Write something about your explorer nature..."
                                    value={profileForm.bio}
                                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-teal w-full"
                                disabled={updatingProfile}
                            >
                                {updatingProfile ? 'Saving...' : 'Save Settings'}
                            </button>
                        </form>
                    </div>
                )}
            </div>
        </div>
    );
};

export default TouristDashboard;
