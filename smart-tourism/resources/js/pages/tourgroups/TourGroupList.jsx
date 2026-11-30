import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';

const TourGroupList = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [groups, setGroups] = useState([]);
    const [destinations, setDestinations] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [joiningId, setJoiningId] = useState(null);

    const [form, setForm] = useState({
        name: '', description: '', destination_id: '',
        departure_date: '', return_date: '',
        max_members: 10, price_per_person: '',
        meeting_point: '',
    });

    const fetchGroups = async () => {
        try {
            const res = await api.get('/tour-groups');
            const data = res.data.data || res.data;
            setGroups(Array.isArray(data) ? data : []);
        } catch {
            toast.error('Failed to load tour groups');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGroups();
        api.get('/destinations').then(res => {
            const d = res.data.data || res.data;
            setDestinations(Array.isArray(d) ? d : []);
        });
    }, []);

    const handleJoin = async (groupId) => {
        if (!user) {
            toast.warning('Please login to join a group');
            navigate('/login');
            return;
        }
        setJoiningId(groupId);
        try {
            await api.post(`/tour-groups/${groupId}/join`);
            toast.success('Join request sent successfully!');
            fetchGroups();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Could not join group');
        } finally {
            setJoiningId(null);
        }
    };

    const handleCreate = async (e) => {
        e.preventDefault();
        if (!user) { navigate('/login'); return; }
        try {
            await api.post('/tour-groups', form);
            toast.success('Tour group created successfully! 🎉');
            setShowCreateModal(false);
            setForm({ name:'', description:'', destination_id:'', departure_date:'', return_date:'', max_members:10, price_per_person:'', meeting_point:'' });
            fetchGroups();
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create group');
        }
    };

    const statusColor = { open: 'var(--success)', full: 'var(--danger)', closed: 'var(--gray-400)' };

    return (
        <div className="page-padding">
            {/* Header */}
            <div className="page-header mb-10">
                <div className="section-container">
                    <div className="flex justify-between items-center flex-wrap gap-4">
                        <div>
                            <span className="badge badge-teal mb-3">👥 Community Tours</span>
                            <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Tour Groups</h1>
                            <p className="text-muted">Join a group, save money, and make friends on the road</p>
                        </div>
                        {user && (
                            <button
                                className="btn btn-gold"
                                onClick={() => setShowCreateModal(true)}
                            >
                                + Create New Group
                            </button>
                        )}
                    </div>
                </div>
            </div>

            <div className="section-container">
                {loading ? (
                    <div className="flex-center py-20"><div className="spinner"></div></div>
                ) : groups.length === 0 ? (
                    <div className="card-glass text-center py-20">
                        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🧳</div>
                        <h3 className="mb-3">No Tour Groups Yet</h3>
                        <p className="text-muted mb-6">Be the first to create a group tour!</p>
                        {user && (
                            <button className="btn btn-teal" onClick={() => setShowCreateModal(true)}>
                                Create First Group
                            </button>
                        )}
                    </div>
                ) : (
                    <div className="grid-3">
                        {groups.map(group => (
                            <motion.div
                                key={group.id}
                                whileHover={{ y: -6 }}
                                className="card card-glass"
                            >
                                <div className="card-body p-6">
                                    {/* Status Badge */}
                                    <div className="flex justify-between items-start mb-4">
                                        <span className="badge badge-teal">{group.destination?.name || 'Bangladesh'}</span>
                                        <span
                                            className="badge-small"
                                            style={{ color: statusColor[group.status] || 'var(--gray-400)', borderColor: statusColor[group.status] }}
                                        >
                                            {group.status?.toUpperCase()}
                                        </span>
                                    </div>

                                    <h3 className="card-title mb-2">{group.name}</h3>
                                    <p className="card-desc text-sm mb-4 line-clamp-2">{group.description}</p>

                                    {/* Details */}
                                    <div className="space-y-2 mb-5">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted">🗓️ Departure</span>
                                            <span className="font-medium">{group.departure_date}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted">🔙 Return</span>
                                            <span className="font-medium">{group.return_date}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted">👥 Members</span>
                                            <span className="font-medium">
                                                {group.current_members}/{group.max_members}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted">💰 Per Person</span>
                                            <span className="text-gold font-bold">৳{group.price_per_person?.toLocaleString()}</span>
                                        </div>
                                        {group.meeting_point && (
                                            <div className="text-sm">
                                                <span className="text-muted">📍 </span>
                                                <span className="text-xs">{group.meeting_point}</span>
                                            </div>
                                        )}
                                    </div>

                                    {/* Organizer */}
                                    <div className="flex items-center gap-2 mb-4 border-t pt-4">
                                        <div className="avatar-circle" style={{ width: '28px', height: '28px', fontSize: '0.75rem' }}>
                                            {group.organizer?.name?.[0] || 'O'}
                                        </div>
                                        <span className="text-xs text-muted">by {group.organizer?.name || 'Organizer'}</span>
                                    </div>

                                    {/* Join Button */}
                                    {group.status === 'open' ? (
                                        <button
                                            className="btn btn-teal w-full"
                                            onClick={() => handleJoin(group.id)}
                                            disabled={joiningId === group.id}
                                        >
                                            {joiningId === group.id ? 'Sending Request...' : 'Request to Join'}
                                        </button>
                                    ) : (
                                        <button className="btn btn-outline w-full" disabled>
                                            {group.status === 'full' ? '🚫 Group Full' : '🔒 Closed'}
                                        </button>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>

            {/* Create Group Modal */}
            <AnimatePresence>
                {showCreateModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed', inset: 0, zIndex: 1000,
                            background: 'rgba(0,0,0,0.7)',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            padding: '1rem',
                        }}
                        onClick={e => e.target === e.currentTarget && setShowCreateModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="card-glass"
                            style={{ width: '100%', maxWidth: '560px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 style={{ fontSize: '1.5rem' }}>Create Tour Group</h2>
                                <button onClick={() => setShowCreateModal(false)} style={{ background: 'none', border: 'none', color: 'var(--gray-400)', fontSize: '1.5rem', cursor: 'pointer' }}>✕</button>
                            </div>

                            <form onSubmit={handleCreate}>
                                <div className="form-group">
                                    <label>Group Name *</label>
                                    <input className="form-control" value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="e.g. Cox's Bazar New Year Trip" required />
                                </div>
                                <div className="form-group">
                                    <label>Description</label>
                                    <textarea className="form-control" rows="3" value={form.description} onChange={e => setForm({...form, description: e.target.value})} placeholder="Tell others about the trip..."></textarea>
                                </div>
                                <div className="form-group">
                                    <label>Destination *</label>
                                    <select className="form-control" value={form.destination_id} onChange={e => setForm({...form, destination_id: e.target.value})} required>
                                        <option value="">Select Destination</option>
                                        {destinations.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
                                    </select>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                        <label>Departure Date *</label>
                                        <input type="date" className="form-control" value={form.departure_date} onChange={e => setForm({...form, departure_date: e.target.value})} required />
                                    </div>
                                    <div className="form-group">
                                        <label>Return Date *</label>
                                        <input type="date" className="form-control" value={form.return_date} onChange={e => setForm({...form, return_date: e.target.value})} required />
                                    </div>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                    <div className="form-group">
                                        <label>Max Members</label>
                                        <input type="number" className="form-control" value={form.max_members} min="2" max="100" onChange={e => setForm({...form, max_members: e.target.value})} />
                                    </div>
                                    <div className="form-group">
                                        <label>Price Per Person (৳)</label>
                                        <input type="number" className="form-control" value={form.price_per_person} onChange={e => setForm({...form, price_per_person: e.target.value})} placeholder="e.g. 7500" />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Meeting Point</label>
                                    <input className="form-control" value={form.meeting_point} onChange={e => setForm({...form, meeting_point: e.target.value})} placeholder="e.g. Dhaka Sayedabad Bus Terminal, Gate 3" />
                                </div>
                                <div className="flex gap-3 mt-4">
                                    <button type="submit" className="btn btn-teal flex-1">Create Group</button>
                                    <button type="button" className="btn btn-outline" onClick={() => setShowCreateModal(false)}>Cancel</button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default TourGroupList;
