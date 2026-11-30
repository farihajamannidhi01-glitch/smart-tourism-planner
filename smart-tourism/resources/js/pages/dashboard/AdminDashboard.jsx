import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import AdminReports from './AdminReports';

const StatCard = ({ icon, label, value, color }) => (
    <div style={{
        background: 'rgba(255,255,255,0.04)',
        backdropFilter: 'blur(20px)',
        border: '1px solid rgba(255,255,255,0.10)',
        borderRadius: '16px',
        padding: '1.5rem',
        display: 'flex',
        alignItems: 'center',
        gap: '1rem',
        transition: 'transform 0.2s ease',
    }}>
        <div style={{
            width: '52px', height: '52px',
            borderRadius: '12px',
            background: `${color}20`,
            border: `1px solid ${color}40`,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '1.5rem', flexShrink: 0,
        }}>
            {icon}
        </div>
        <div>
            <p style={{ color: '#94A3B8', fontSize: '0.78rem', textTransform: 'uppercase', letterSpacing: '0.06em', fontWeight: '600' }}>{label}</p>
            <p style={{ fontSize: '2rem', fontWeight: '800', color: color, lineHeight: 1.1, marginTop: '2px' }}>{value}</p>
        </div>
    </div>
);

const AdminDashboard = () => {
    const [stats, setStats] = useState(null);
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [replyingId, setReplyingId] = useState(null);
    const [replyText, setReplyText] = useState('');
    const [activeSection, setActiveSection] = useState('overview');

    const fetchAdminData = async () => {
        try {
            const [statsRes, contactsRes] = await Promise.all([
                api.get('/admin/stats'),
                api.get('/admin/contacts')
            ]);
            setStats(statsRes.data);
            setContacts(contactsRes.data.data || []);
        } catch (error) {
            console.error('Error fetching admin data', error);
            toast.error('Failed to load administrative reports');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchAdminData(); }, []);

    const handleUpdateBookingStatus = async (id, status) => {
        try {
            await api.patch(`/admin/bookings/${id}/status`, { status });
            toast.success(`Booking status updated to ${status}`);
            fetchAdminData();
        } catch (error) {
            toast.error('Failed to update booking status');
        }
    };

    const handleReplyContact = async (id) => {
        if (!replyText.trim()) { toast.error('Reply message cannot be empty'); return; }
        try {
            await api.post(`/admin/contacts/${id}/reply`, { reply: replyText });
            toast.success('Reply submitted successfully');
            setReplyText(''); setReplyingId(null);
            fetchAdminData();
        } catch (error) {
            toast.error('Failed to submit reply');
        }
    };

    if (loading) {
        return (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '60vh' }}>
                <div className="spinner"></div>
            </div>
        );
    }

    const sidebarItems = [
        { id: 'overview', icon: '📊', label: 'Dashboard Overview' },
        { id: 'bookings', icon: '🎫', label: 'Manage Bookings' },
        { id: 'queries', icon: '💬', label: 'Customer Queries' },
        { id: 'reports', icon: '📈', label: 'Data Reports' },
    ];

    return (
        <div style={{ display: 'flex', minHeight: '100vh', paddingTop: '70px', background: 'var(--navy)' }}>

            {/* ── LEFT SIDEBAR ── */}
            <aside style={{
                width: '240px',
                flexShrink: 0,
                background: 'rgba(15,23,41,0.95)',
                borderRight: '1px solid rgba(255,255,255,0.08)',
                position: 'sticky',
                top: '70px',
                height: 'calc(100vh - 70px)',
                display: 'flex',
                flexDirection: 'column',
                padding: '1.5rem 1rem',
                overflowY: 'auto',
            }}>
                {/* Brand */}
                <div style={{
                    padding: '0.75rem 0.75rem 1.25rem',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    marginBottom: '1rem',
                }}>
                    <p style={{ fontSize: '0.72rem', color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: '600' }}>
                        Control Panel
                    </p>
                    <h2 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#14B8A6', marginTop: '4px' }}>
                        Admin Panel
                    </h2>
                </div>

                {/* Nav items */}
                <nav style={{ flex: 1 }}>
                    {sidebarItems.map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveSection(item.id)}
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                width: '100%',
                                padding: '0.75rem 1rem',
                                marginBottom: '4px',
                                borderRadius: '10px',
                                border: 'none',
                                background: activeSection === item.id
                                    ? 'rgba(20,184,166,0.15)'
                                    : 'transparent',
                                borderLeft: activeSection === item.id
                                    ? '3px solid #14B8A6'
                                    : '3px solid transparent',
                                color: activeSection === item.id ? '#14B8A6' : '#94A3B8',
                                fontWeight: activeSection === item.id ? '700' : '500',
                                fontSize: '0.88rem',
                                cursor: 'pointer',
                                textAlign: 'left',
                                transition: 'all 0.2s ease',
                            }}
                        >
                            <span style={{ fontSize: '1.1rem' }}>{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                {/* Footer info */}
                <div style={{
                    marginTop: 'auto',
                    padding: '0.75rem',
                    background: 'rgba(20,184,166,0.08)',
                    borderRadius: '10px',
                    border: '1px solid rgba(20,184,166,0.2)',
                }}>
                    <p style={{ fontSize: '0.75rem', color: '#14B8A6', fontWeight: '600' }}>⚡ Live Data</p>
                    <p style={{ fontSize: '0.72rem', color: '#94A3B8', marginTop: '2px' }}>Auto-refreshes on action</p>
                </div>
            </aside>

            {/* ── MAIN CONTENT ── */}
            <main style={{ flex: 1, padding: '2rem 2.5rem', overflowY: 'auto' }}>

                {/* Page Header */}
                <div style={{
                    background: 'linear-gradient(135deg, rgba(20,184,166,0.12), rgba(245,158,11,0.06))',
                    border: '1px solid rgba(20,184,166,0.2)',
                    borderRadius: '16px',
                    padding: '1.75rem 2rem',
                    marginBottom: '2rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <div>
                        <h1 style={{
                            fontSize: '2rem', fontWeight: '800',
                            color: 'var(--white)', fontFamily: "'Playfair Display', serif",
                            marginBottom: '0.3rem',
                        }}>
                            Admin Panel
                        </h1>
                        <p style={{ color: '#94A3B8', fontSize: '0.95rem' }}>
                            Real-time stats, booking controls & customer queries
                        </p>
                    </div>
                    <button
                        onClick={fetchAdminData}
                        style={{
                            padding: '0.6rem 1.2rem',
                            background: 'rgba(20,184,166,0.15)',
                            border: '1px solid rgba(20,184,166,0.3)',
                            borderRadius: '10px',
                            color: '#14B8A6',
                            fontWeight: '600',
                            fontSize: '0.85rem',
                            cursor: 'pointer',
                        }}
                    >
                        🔄 Refresh
                    </button>
                </div>

                {/* ── Stats Cards ── */}
                {stats && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
                        <StatCard icon="👥" label="Total Customers" value={stats.totalUsers} color="#14B8A6" />
                        <StatCard icon="🎫" label="Active Bookings" value={stats.totalBookings} color="#F59E0B" />
                        <StatCard icon="💰" label="Total Revenue" value={`$${stats.totalRevenue}`} color="#22C55E" />
                        <StatCard icon="💬" label="Unreplied Queries" value={stats.newContacts} color="#EF4444" />
                    </div>
                )}

                {/* ── Charts ── */}
                {stats && (activeSection === 'overview' || activeSection === 'reports') && (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
                        <div style={{
                            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.10)',
                            borderRadius: '16px', padding: '1.5rem',
                        }}>
                            <h3 style={{ color: '#14B8A6', fontWeight: '700', marginBottom: '1.25rem', fontSize: '1rem' }}>
                                📅 Monthly Bookings & Revenue
                            </h3>
                            <ResponsiveContainer width="100%" height={260}>
                                <BarChart data={stats.bookingsByMonth}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#162038" />
                                    <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                                    <YAxis stroke="#94A3B8" fontSize={11} />
                                    <Tooltip contentStyle={{ backgroundColor: '#0F1729', border: '1px solid #162038', borderRadius: '8px' }} />
                                    <Legend />
                                    <Bar dataKey="revenue" fill="#14B8A6" name="Revenue ($)" radius={[4,4,0,0]} />
                                    <Bar dataKey="count" fill="#F59E0B" name="Bookings" radius={[4,4,0,0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>

                        <div style={{
                            background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.10)',
                            borderRadius: '16px', padding: '1.5rem',
                        }}>
                            <h3 style={{ color: '#F59E0B', fontWeight: '700', marginBottom: '1.25rem', fontSize: '1rem' }}>
                                🏔️ Top Visited Destinations
                            </h3>
                            <ResponsiveContainer width="100%" height={260}>
                                <BarChart data={stats.topDestinations} layout="vertical">
                                    <CartesianGrid strokeDasharray="3 3" stroke="#162038" />
                                    <XAxis type="number" stroke="#94A3B8" fontSize={11} />
                                    <YAxis dataKey="name" type="category" stroke="#94A3B8" width={110} fontSize={11} />
                                    <Tooltip contentStyle={{ backgroundColor: '#0F1729', border: '1px solid #162038', borderRadius: '8px' }} />
                                    <Bar dataKey="trips_count" fill="#F59E0B" name="Visits" radius={[0,4,4,0]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                )}

                {/* ── Bookings Table ── */}
                {stats?.recentBookings && (activeSection === 'overview' || activeSection === 'bookings') && (
                    <div style={{
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.10)',
                        borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem',
                    }}>
                        <h3 style={{ color: '#14B8A6', fontWeight: '700', marginBottom: '1.25rem', fontSize: '1rem' }}>
                            🎫 Recent Customer Bookings
                        </h3>
                        <div style={{ overflowX: 'auto' }}>
                            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                                <thead>
                                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                                        {['Customer', 'Package / Hotel', 'Cost', 'Status', 'Actions'].map(h => (
                                            <th key={h} style={{
                                                padding: '0.75rem 1rem', textAlign: 'left',
                                                fontSize: '0.75rem', textTransform: 'uppercase',
                                                letterSpacing: '0.06em', color: '#94A3B8', fontWeight: '600',
                                            }}>{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {stats.recentBookings.map((bk) => (
                                        <tr key={bk.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                            <td style={{ padding: '1rem', fontWeight: '600', color: 'var(--white)' }}>
                                                {bk.user?.name || 'Explorer'}
                                            </td>
                                            <td style={{ padding: '1rem', color: '#94A3B8', fontSize: '0.9rem' }}>
                                                {bk.package?.name || 'Custom Plan'}
                                                {bk.hotel && <span style={{ display: 'block', fontSize: '0.8rem', marginTop: '2px' }}>🏨 {bk.hotel.name}</span>}
                                            </td>
                                            <td style={{ padding: '1rem', color: '#F59E0B', fontWeight: '700' }}>${bk.total_price}</td>
                                            <td style={{ padding: '1rem' }}>
                                                <span style={{
                                                    display: 'inline-block', padding: '0.2rem 0.7rem',
                                                    borderRadius: '999px', fontSize: '0.72rem', fontWeight: '700',
                                                    background: bk.status === 'confirmed' ? 'rgba(20,184,166,0.2)' : bk.status === 'pending' ? 'rgba(245,158,11,0.2)' : 'rgba(239,68,68,0.2)',
                                                    color: bk.status === 'confirmed' ? '#14B8A6' : bk.status === 'pending' ? '#F59E0B' : '#EF4444',
                                                    border: `1px solid ${bk.status === 'confirmed' ? 'rgba(20,184,166,0.4)' : bk.status === 'pending' ? 'rgba(245,158,11,0.4)' : 'rgba(239,68,68,0.4)'}`,
                                                }}>
                                                    {bk.status.toUpperCase()}
                                                </span>
                                            </td>
                                            <td style={{ padding: '1rem' }}>
                                                {bk.status === 'pending' && (
                                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                        <button
                                                            onClick={() => handleUpdateBookingStatus(bk.id, 'confirmed')}
                                                            style={{
                                                                padding: '0.35rem 0.9rem', borderRadius: '8px',
                                                                background: 'rgba(20,184,166,0.2)', border: '1px solid rgba(20,184,166,0.4)',
                                                                color: '#14B8A6', fontWeight: '600', fontSize: '0.8rem', cursor: 'pointer',
                                                            }}
                                                        >
                                                            ✓ Approve
                                                        </button>
                                                        <button
                                                            onClick={() => handleUpdateBookingStatus(bk.id, 'cancelled')}
                                                            style={{
                                                                padding: '0.35rem 0.9rem', borderRadius: '8px',
                                                                background: 'rgba(239,68,68,0.15)', border: '1px solid rgba(239,68,68,0.3)',
                                                                color: '#EF4444', fontWeight: '600', fontSize: '0.8rem', cursor: 'pointer',
                                                            }}
                                                        >
                                                            ✗ Cancel
                                                        </button>
                                                    </div>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

                {/* ── Customer Queries ── */}
                {(activeSection === 'overview' || activeSection === 'queries') && (
                    <div style={{
                        background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.10)',
                        borderRadius: '16px', padding: '1.5rem', marginBottom: '2rem',
                    }}>
                        <h3 style={{ color: '#F59E0B', fontWeight: '700', marginBottom: '1.25rem', fontSize: '1rem' }}>
                            💬 Customer Queries & Messages
                        </h3>
                        {contacts.length > 0 ? (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                {contacts.map((msg) => (
                                    <div key={msg.id} style={{
                                        background: 'rgba(255,255,255,0.03)',
                                        border: '1px solid rgba(255,255,255,0.08)',
                                        borderRadius: '12px', padding: '1.25rem',
                                    }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                                            <div>
                                                <h4 style={{ fontWeight: '600', color: 'var(--white)', fontSize: '0.95rem' }}>{msg.subject}</h4>
                                                <p style={{ fontSize: '0.8rem', color: '#94A3B8', marginTop: '2px' }}>
                                                    From: {msg.name} ({msg.email})
                                                </p>
                                            </div>
                                            <span style={{
                                                padding: '0.2rem 0.6rem', borderRadius: '999px',
                                                fontSize: '0.7rem', fontWeight: '700',
                                                background: msg.status === 'replied' ? 'rgba(20,184,166,0.2)' : 'rgba(245,158,11,0.2)',
                                                color: msg.status === 'replied' ? '#14B8A6' : '#F59E0B',
                                                border: `1px solid ${msg.status === 'replied' ? 'rgba(20,184,166,0.4)' : 'rgba(245,158,11,0.4)'}`,
                                            }}>
                                                {msg.status.toUpperCase()}
                                            </span>
                                        </div>
                                        <p style={{ color: '#94A3B8', fontSize: '0.88rem', lineHeight: '1.6' }}>{msg.message}</p>

                                        {msg.admin_reply && (
                                            <div style={{
                                                marginTop: '0.75rem', paddingTop: '0.75rem',
                                                borderTop: '1px solid rgba(255,255,255,0.08)',
                                            }}>
                                                <p style={{ fontSize: '0.78rem', color: '#14B8A6', fontWeight: '600' }}>Admin Reply:</p>
                                                <p style={{ fontSize: '0.85rem', color: '#94A3B8', fontStyle: 'italic', marginTop: '4px' }}>{msg.admin_reply}</p>
                                            </div>
                                        )}

                                        {msg.status === 'new' && (
                                            <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
                                                {replyingId === msg.id ? (
                                                    <div>
                                                        <textarea
                                                            rows="3"
                                                            className="form-control"
                                                            placeholder="Type reply message..."
                                                            value={replyText}
                                                            onChange={(e) => setReplyText(e.target.value)}
                                                            style={{ marginBottom: '0.75rem', resize: 'vertical' }}
                                                        />
                                                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                            <button
                                                                onClick={() => handleReplyContact(msg.id)}
                                                                style={{
                                                                    padding: '0.5rem 1.2rem', borderRadius: '8px',
                                                                    background: 'rgba(20,184,166,0.2)', border: '1px solid rgba(20,184,166,0.4)',
                                                                    color: '#14B8A6', fontWeight: '600', fontSize: '0.85rem', cursor: 'pointer',
                                                                }}
                                                            >
                                                                ✓ Submit Reply
                                                            </button>
                                                            <button
                                                                onClick={() => setReplyingId(null)}
                                                                style={{
                                                                    padding: '0.5rem 1rem', borderRadius: '8px',
                                                                    background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)',
                                                                    color: '#94A3B8', fontWeight: '600', fontSize: '0.85rem', cursor: 'pointer',
                                                                }}
                                                            >
                                                                Cancel
                                                            </button>
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => setReplyingId(msg.id)}
                                                        style={{
                                                            padding: '0.45rem 1rem', borderRadius: '8px',
                                                            background: 'rgba(245,158,11,0.15)', border: '1px solid rgba(245,158,11,0.3)',
                                                            color: '#F59E0B', fontWeight: '600', fontSize: '0.82rem', cursor: 'pointer',
                                                        }}
                                                    >
                                                        💬 Reply Message
                                                    </button>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <p style={{ textAlign: 'center', padding: '2.5rem', color: '#94A3B8' }}>
                                No customer queries found.
                            </p>
                        )}
                    </div>
                )}

                {/* ── Admin Reports ── */}
                {(activeSection === 'overview' || activeSection === 'reports') && (
                    <AdminReports />
                )}

            </main>
        </div>
    );
};

export default AdminDashboard;
