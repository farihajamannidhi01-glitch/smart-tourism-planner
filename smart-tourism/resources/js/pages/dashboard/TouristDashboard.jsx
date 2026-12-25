import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { Link, useSearchParams } from 'react-router-dom';
import ExpenseTracker from './ExpenseTracker';
import TripFormModal from '../../components/TripFormModal';

const formatTripDate = (value) => {
    if (!value) return '—';
    return new Date(value).toLocaleDateString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

const getStatusBadgeClass = (status) => {
    switch (status) {
        case 'planned':
            return 'badge-teal';
        case 'ongoing':
            return 'badge-gold';
        case 'completed':
            return 'badge-green';
        case 'cancelled':
            return 'badge-red';
        default:
            return 'badge-teal';
    }
};

const TouristDashboard = () => {
    const { user, updateProfile } = useAuth();
    const [searchParams, setSearchParams] = useSearchParams();
    const initialTab = searchParams.get('tab') || 'overview';

    const [stats, setStats] = useState(null);
    const [trips, setTrips] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [tripsLoading, setTripsLoading] = useState(false);
    const [activeTab, setActiveTab] = useState(initialTab);
    const [tripNotice, setTripNotice] = useState(null);

    // Edit & Delete Trip state
    const [editingTrip, setEditingTrip] = useState(null);
    const [tripToDelete, setTripToDelete] = useState(null);
    const [deletingTrip, setDeletingTrip] = useState(false);
    const deleteDialogRef = useRef(null);

    // Profile Settings Form State
    const [profileForm, setProfileForm] = useState({
        name: user?.name || '',
        phone: user?.phone || '',
        country: user?.country || '',
        bio: user?.bio || '',
    });
    const [updatingProfile, setUpdatingProfile] = useState(false);

    useEffect(() => {
        const paramTab = searchParams.get('tab');
        if (paramTab && ['overview', 'trips', 'bookings', 'expenses', 'profile'].includes(paramTab)) {
            setActiveTab(paramTab);
        }
    }, [searchParams]);

    const switchTab = (tab) => {
        setActiveTab(tab);
        setSearchParams(tab === 'overview' ? {} : { tab });
    };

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

    const fetchTrips = async () => {
        setTripsLoading(true);
        try {
            const response = await api.get('/trips');
            const list = response.data.data || response.data;
            setTrips(Array.isArray(list) ? list : []);
        } catch (error) {
            console.error('Error fetching trips', error);
            toast.error('Failed to load saved trips');
        } finally {
            setTripsLoading(false);
        }
    };

    const fetchDestinations = async () => {
        try {
            const response = await api.get('/destinations');
            const list = response.data.data || response.data;
            setDestinations(Array.isArray(list) ? list : []);
        } catch (error) {
            console.error('Error fetching destinations', error);
        }
    };

    useEffect(() => {
        fetchStats();
        fetchTrips();
        fetchDestinations();
    }, []);

    useEffect(() => {
        const dialog = deleteDialogRef.current;
        if (!dialog) return;

        if (tripToDelete && !dialog.open) {
            dialog.showModal();
        } else if (!tripToDelete && dialog.open) {
            dialog.close();
        }
    }, [tripToDelete]);

    useEffect(() => {
        const dialog = deleteDialogRef.current;
        if (!dialog) return;
        const onClose = () => {
            dialog.returnValue = '';
            setTripToDelete(null);
        };
        dialog.addEventListener('close', onClose);
        return () => dialog.removeEventListener('close', onClose);
    }, []);

    const handleTripUpdated = (updatedTrip) => {
        setTrips((prev) => prev.map((t) => (t.id === updatedTrip.id ? updatedTrip : t)));
        setTripNotice({ type: 'success', message: `Trip "${updatedTrip.title}" updated successfully.` });
        fetchStats();
    };

    const handleConfirmDeleteTrip = async () => {
        if (!tripToDelete) return;
        setDeletingTrip(true);
        try {
            await api.delete(`/trips/${tripToDelete.id}`);
            const deletedTitle = tripToDelete.title;
            setTrips((prev) => prev.filter((t) => t.id !== tripToDelete.id));
            setTripNotice({ type: 'success', message: `Trip "${deletedTitle}" deleted successfully.` });
            toast.success('Trip deleted successfully');
            setTripToDelete(null);
            fetchStats();
        } catch (error) {
            console.error('Error deleting trip', error);
            const msg = error.response?.data?.message || 'Failed to delete trip';
            setTripNotice({ type: 'error', message: msg });
            toast.error(msg);
        } finally {
            setDeletingTrip(false);
        }
    };

    const handleProfileSubmit = async (e) => {
        e.preventDefault();
        setUpdatingProfile(true);
        try {
            await updateProfile(profileForm);
            toast.success('Profile updated successfully!');
        } catch (error) {
            toast.error(error?.message || 'Failed to update profile');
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
            <header className="page-header dashboard-header-bar mb-8">
                <div>
                    <h1 className="hero-title text-left">Welcome Back, {user?.name}!</h1>
                    <p className="section-subtitle text-left mb-0">Manage your travel itineraries, bookings, and wishlist</p>
                </div>
                <Link to="/trip-planner" className="btn btn-primary">+ Plan New Trip</Link>
            </header>

            {/* Stats Cards Row */}
            {stats && (
                <div className="grid grid-4 gap-6 mb-8">
                    <div className="card-glass p-6 text-center rounded-lg">
                        <span className="text-3xl">✈</span>
                        <h4 className="text-muted text-xs uppercase font-bold mt-2">Planned Trips</h4>
                        <p className="text-3xl font-bold text-teal mt-1">{stats.totalTrips}</p>
                    </div>
                    <div className="card-glass p-6 text-center rounded-lg">
                        <span className="text-3xl">🎫</span>
                        <h4 className="text-muted text-xs uppercase font-bold mt-2">Total Bookings</h4>
                        <p className="text-3xl font-bold text-gold mt-1">{stats.totalBookings}</p>
                    </div>
                    <div className="card-glass p-6 text-center rounded-lg">
                        <span className="text-3xl">💵</span>
                        <h4 className="text-muted text-xs uppercase font-bold mt-2">Total Spent</h4>
                        <p className="text-3xl font-bold text-teal mt-1">${stats.totalSpent}</p>
                    </div>
                    <div className="card-glass p-6 text-center rounded-lg">
                        <span className="text-3xl">♥</span>
                        <h4 className="text-muted text-xs uppercase font-bold mt-2">Wishlist Items</h4>
                        <p className="text-3xl font-bold text-gold mt-1">{stats.wishlistCount}</p>
                    </div>
                </div>
            )}

            {/* Tabs Navigation */}
            <nav className="tabs-nav card-glass rounded-lg mb-8" aria-label="Dashboard sections">
                <button
                    type="button"
                    className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
                    onClick={() => switchTab('overview')}
                >
                    📊 Overview
                </button>
                <button
                    type="button"
                    className={`tab-btn ${activeTab === 'trips' ? 'active' : ''}`}
                    onClick={() => switchTab('trips')}
                >
                    🗺 My Trips ({trips.length})
                </button>
                <button
                    type="button"
                    className={`tab-btn ${activeTab === 'bookings' ? 'active' : ''}`}
                    onClick={() => switchTab('bookings')}
                >
                    🎫 Manage Bookings
                </button>
                <button
                    type="button"
                    className={`tab-btn ${activeTab === 'expenses' ? 'active' : ''}`}
                    onClick={() => switchTab('expenses')}
                >
                    💵 Expense Tracker
                </button>
                <button
                    type="button"
                    className={`tab-btn ${activeTab === 'profile' ? 'active' : ''}`}
                    onClick={() => switchTab('profile')}
                >
                    ⚙️ Profile Settings
                </button>
            </nav>

            {/* Tab Contents */}
            <div className="tab-content">
                {/* 1. OVERVIEW TAB */}
                {activeTab === 'overview' && (
                    <div className="grid grid-2 gap-8">
                        {/* Upcoming / Saved Trips */}
                        <div className="card-glass p-6 rounded-lg">
                            <div className="trip-card-header">
                                <h3 className="text-lg font-bold text-teal">
                                    {stats?.upcomingTrips?.length > 0 ? 'Upcoming Planned Trips' : 'Your Saved Trips'}
                                </h3>
                                <button
                                    type="button"
                                    className="btn btn-outline btn-sm"
                                    onClick={() => switchTab('trips')}
                                >
                                    Manage All ({trips.length})
                                </button>
                            </div>
                            {tripNotice && (
                                <div
                                    role={tripNotice.type === 'error' ? 'alert' : 'status'}
                                    aria-live="polite"
                                    className={`trip-notification ${
                                        tripNotice.type === 'error'
                                            ? 'trip-notification--error'
                                            : 'trip-notification--success'
                                    }`}
                                >
                                    <span aria-hidden="true">{tripNotice.type === 'error' ? '⚠' : '✓'}</span>
                                    <span>{tripNotice.message}</span>
                                </div>
                            )}
                            {(stats?.upcomingTrips?.length > 0 ? stats.upcomingTrips : trips.slice(0, 5)).length > 0 ? (
                                <div className="space-y-4">
                                    {(stats?.upcomingTrips?.length > 0 ? stats.upcomingTrips : trips.slice(0, 5)).map((trip) => (
                                        <div key={trip.id} className="dashboard-list-row">
                                            <div>
                                                <h4 className="font-semibold text-white">{trip.title}</h4>
                                                <p className="text-xs text-muted">
                                                    📍 {trip.destination?.name || 'Destination'} — {formatTripDate(trip.start_date)} to {formatTripDate(trip.end_date)}
                                                </p>
                                            </div>
                                            <div className="trip-crud-actions">
                                                <span className={`badge ${getStatusBadgeClass(trip.status)}`}>{trip.status}</span>
                                                <button
                                                    type="button"
                                                    className="btn btn-outline btn-sm"
                                                    onClick={() => setEditingTrip(trip)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => setTripToDelete(trip)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="text-center py-8">
                                    <p className="text-muted text-sm mb-4">No trips planned yet.</p>
                                    <Link to="/trip-planner" className="btn btn-primary btn-sm">Create Trip Now</Link>
                                </div>
                            )}
                        </div>

                        {/* Recent Bookings Summary */}
                        <div className="card-glass p-6 rounded-lg">
                            <div className="trip-card-header">
                                <h3 className="text-lg font-bold text-gold">Recent Activity</h3>
                            </div>
                            {stats?.recentBookings && stats.recentBookings.length > 0 ? (
                                <div className="space-y-4">
                                    {stats.recentBookings.map((bk) => (
                                        <div key={bk.id} className="dashboard-list-row">
                                            <div>
                                                <h4 className="font-semibold text-white">{bk.package?.name || bk.hotel?.name || 'Custom Booking'}</h4>
                                                <p className="text-xs text-muted">Price: ${bk.total_price} — travelers: {bk.travelers_count}</p>
                                            </div>
                                            <span className={`badge ${bk.status === 'confirmed' ? 'badge-teal' : bk.status === 'pending' ? 'badge-gold' : 'badge-red'}`}>
                                                {bk.status.toUpperCase()}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-muted text-center py-8 text-sm">No recent bookings recorded.</p>
                            )}
                        </div>
                    </div>
                )}

                {/* 2. MY TRIPS CRUD TAB */}
                {activeTab === 'trips' && (
                    <div className="card-glass p-6 rounded-lg">
                        <div className="trip-card-header">
                            <div>
                                <h3 className="text-lg font-bold text-teal">My Planned Trips</h3>
                                <p className="text-xs text-muted mt-1">View, edit, or delete your saved trips from the database.</p>
                            </div>
                            <Link to="/trip-planner" className="btn btn-primary btn-sm">+ Create New Trip</Link>
                        </div>

                        {tripNotice && (
                            <div
                                role={tripNotice.type === 'error' ? 'alert' : 'status'}
                                aria-live="polite"
                                className={`trip-notification ${
                                    tripNotice.type === 'error'
                                        ? 'trip-notification--error'
                                        : 'trip-notification--success'
                                }`}
                            >
                                <span aria-hidden="true">{tripNotice.type === 'error' ? '⚠' : '✓'}</span>
                                <span>{tripNotice.message}</span>
                            </div>
                        )}

                        {tripsLoading ? (
                            <div className="flex-center py-8">
                                <div className="spinner"></div>
                            </div>
                        ) : trips.length > 0 ? (
                            <div className="table-wrapper" tabIndex={0} aria-label="Saved trips table">
                                <table className="responsive-admin-table">
                                    <thead>
                                        <tr>
                                            <th>Trip Title</th>
                                            <th>Destination</th>
                                            <th>Dates</th>
                                            <th>Travelers</th>
                                            <th>Budget</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {trips.map((trip) => (
                                            <tr key={trip.id}>
                                                <th scope="row" data-label="Trip Title">
                                                    <div>{trip.title}</div>
                                                    {trip.notes && (
                                                        <div className="text-xs text-muted font-normal mt-1">{trip.notes}</div>
                                                    )}
                                                </th>
                                                <td data-label="Destination">{trip.destination?.name || '—'}</td>
                                                <td data-label="Dates">
                                                    {formatTripDate(trip.start_date)} → {formatTripDate(trip.end_date)}
                                                </td>
                                                <td data-label="Travelers">{trip.travelers_count}</td>
                                                <td data-label="Budget" className="text-gold font-semibold">
                                                    ${Number(trip.total_budget || 0).toLocaleString()}
                                                </td>
                                                <td data-label="Status">
                                                    <span className={`badge ${getStatusBadgeClass(trip.status)}`}>
                                                        {trip.status}
                                                    </span>
                                                </td>
                                                <td data-label="Actions">
                                                    <div className="trip-crud-actions">
                                                        <button
                                                            type="button"
                                                            className="btn btn-outline btn-sm"
                                                            onClick={() => setEditingTrip(trip)}
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="btn btn-danger btn-sm"
                                                            onClick={() => setTripToDelete(trip)}
                                                        >
                                                            Delete
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="text-center py-8">
                                <p className="text-muted text-sm mb-4">You have not created any trips yet.</p>
                                <Link to="/trip-planner" className="btn btn-primary btn-sm">Plan Your First Trip</Link>
                            </div>
                        )}
                    </div>
                )}

                {/* 3. BOOKINGS TAB */}
                {activeTab === 'bookings' && (
                    <div className="card-glass p-6 rounded-lg">
                        <h3 className="text-lg font-bold mb-6 text-teal">Your Bookings Management</h3>
                        {stats?.recentBookings && stats.recentBookings.length > 0 ? (
                            <div className="table-wrapper">
                                <table className="responsive-admin-table">
                                    <thead>
                                        <tr>
                                            <th>Booking ID</th>
                                            <th>Details</th>
                                            <th>Total Cost</th>
                                            <th>Status</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stats.recentBookings.map((bk) => (
                                            <tr key={bk.id}>
                                                <th scope="row" data-label="Booking ID">BK-00{bk.id}</th>
                                                <td data-label="Details">
                                                    <p className="font-semibold text-white">{bk.package?.name || 'Custom Stay Plan'}</p>
                                                    {bk.hotel && <p className="text-xs text-muted">🏨 Hotel: {bk.hotel.name}</p>}
                                                </td>
                                                <td data-label="Total Cost" className="text-gold font-bold">${bk.total_price}</td>
                                                <td data-label="Status">
                                                    <span className={`badge ${bk.status === 'confirmed' ? 'badge-teal' : bk.status === 'pending' ? 'badge-gold' : 'badge-red'}`}>
                                                        {bk.status.toUpperCase()}
                                                    </span>
                                                </td>
                                                <td data-label="Actions">
                                                    {bk.status !== 'cancelled' && (
                                                        <button
                                                            type="button"
                                                            onClick={() => handleCancelBooking(bk.id)}
                                                            className="btn btn-danger btn-sm"
                                                        >
                                                            Cancel
                                                        </button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="text-muted text-center py-8">No bookings available to manage.</p>
                        )}
                    </div>
                )}

                {/* 4. EXPENSE TRACKER TAB */}
                {activeTab === 'expenses' && (
                    <ExpenseTracker />
                )}

                {/* 5. PROFILE SETTINGS TAB */}
                {activeTab === 'profile' && (
                    <div className="card-glass p-8 rounded-lg" style={{ maxWidth: '680px', marginInline: 'auto' }}>
                        <h3 className="text-lg font-bold mb-6 text-teal">Update Profile Settings</h3>
                        <form onSubmit={handleProfileSubmit} className="space-y-4">
                            <div className="form-group">
                                <label htmlFor="profile-name" className="form-label">Full Name</label>
                                <input
                                    id="profile-name"
                                    type="text"
                                    className="form-control"
                                    value={profileForm.name}
                                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                    required
                                />
                            </div>

                            <div className="trip-form-grid">
                                <div className="form-group">
                                    <label htmlFor="profile-phone" className="form-label">Phone Number</label>
                                    <input
                                        id="profile-phone"
                                        type="text"
                                        className="form-control"
                                        value={profileForm.phone}
                                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                    />
                                </div>
                                <div className="form-group">
                                    <label htmlFor="profile-country" className="form-label">Country</label>
                                    <input
                                        id="profile-country"
                                        type="text"
                                        className="form-control"
                                        value={profileForm.country}
                                        onChange={(e) => setProfileForm({ ...profileForm, country: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="profile-bio" className="form-label">Travel Bio</label>
                                <textarea
                                    id="profile-bio"
                                    rows="4"
                                    className="form-control trip-textarea"
                                    placeholder="Write something about your explorer nature..."
                                    value={profileForm.bio}
                                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-full"
                                disabled={updatingProfile}
                            >
                                {updatingProfile ? 'Saving...' : 'Save Settings'}
                            </button>
                        </form>
                    </div>
                )}
            </div>

            {/* Edit Trip Modal */}
            <TripFormModal
                isOpen={Boolean(editingTrip)}
                trip={editingTrip}
                destinations={destinations}
                onClose={() => setEditingTrip(null)}
                onSaved={handleTripUpdated}
            />

            {/* Delete Trip Confirmation Modal */}
            <dialog
                ref={deleteDialogRef}
                className="app-dialog app-dialog--sm"
                aria-labelledby="delete-trip-dialog-title"
                closedby="any"
            >
                <div className="app-dialog__header">
                    <h1 id="delete-trip-dialog-title" className="app-dialog__title">
                        Delete Trip?
                    </h1>
                    <button
                        type="button"
                        className="app-dialog__close"
                        aria-label="Close delete confirmation"
                        onClick={() => setTripToDelete(null)}
                    >
                        ×
                    </button>
                </div>
                <div className="app-dialog__body">
                    <p className="text-muted">
                        Are you sure you want to permanently delete{' '}
                        <strong className="text-white">{tripToDelete?.title}</strong>? This action cannot be undone.
                    </p>
                    <div className="app-dialog__footer">
                        <button
                            type="button"
                            className="btn btn-outline"
                            autoFocus
                            onClick={() => setTripToDelete(null)}
                            disabled={deletingTrip}
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            className="btn btn-danger"
                            onClick={handleConfirmDeleteTrip}
                            disabled={deletingTrip}
                        >
                            {deletingTrip ? 'Deleting...' : 'Delete Trip'}
                        </button>
                    </div>
                </div>
            </dialog>
        </div>
    );
};

export default TouristDashboard;
