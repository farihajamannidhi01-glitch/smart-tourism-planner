import React, { useState } from 'react';
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts';
import { TrendingUp, TrendingDown, Package, CalendarCheck, DollarSign, Users, Compass, Clock, CheckCircle, XCircle, ArrowRight, Ticket } from 'lucide-react';
import { MOCK_STATS, MONTHLY_REVENUE, TOP_DESTINATIONS, BOOKINGS, CUSTOMERS, REVIEWS } from '../data/mockData';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import DigitalTicketModal from '../components/DigitalTicketModal';

const COLORS = ['#6366F1', '#8B5CF6', '#06B6D4', '#22C55E', '#F59E0B'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ background: 'var(--bg-2)', border: '1px solid var(--border-2)', borderRadius: 10, padding: '0.75rem 1rem', fontSize: '0.82rem' }}>
        <p style={{ color: 'var(--text-3)', marginBottom: 4 }}>{label}</p>
        {payload.map(p => (
          <p key={p.name} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {typeof p.value === 'number' && p.name.includes('Revenue') ? `৳${p.value.toLocaleString()}` : p.value}</p>
        ))}
      </div>
    );
  }
  return null;
};

const StatCard = ({ icon: Icon, label, value, change, up, color, bg }) => (
  <div className="stat-card" style={{ '--stat-color': color }}>
    <div className="stat-icon" style={{ background: bg }}>
      <Icon size={20} color={color} />
    </div>
    <div style={{ flex: 1 }}>
      <div className="stat-value">{typeof value === 'number' ? value.toLocaleString() : value}</div>
      <div className="stat-label">{label}</div>
      {change && (
        <div className={`stat-change ${up ? 'up' : 'down'}`}>
          {up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {change} vs last month
        </div>
      )}
    </div>
  </div>
);

const Dashboard = () => {
  const { t } = useLanguage();
  const [selectedBooking, setSelectedBooking] = useState(null);

  const pieData = [
    { name: 'Completed', value: MOCK_STATS.completedTours },
    { name: 'Pending', value: MOCK_STATS.pendingBookings },
    { name: 'Cancelled', value: MOCK_STATS.cancelledTours },
  ];

  const recentBookings = BOOKINGS.slice(0, 6);
  const latestCustomers = CUSTOMERS.slice(0, 5);
  const latestReviews = REVIEWS.slice(0, 4);

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">{t('dashboard')}</h1>
          <p className="page-subtitle">{t('welcomeBack')}</p>
        </div>
        <div className="page-actions">
          <Link to="/bookings" className="btn btn-secondary">View Bookings</Link>
          <Link to="/packages" className="btn btn-primary">+ New Package</Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '1.5rem' }}>
        <StatCard icon={Package} label={t('totalPackages')} value={MOCK_STATS.totalPackages} change="+12%" up color="#6366F1" bg="rgba(99,102,241,0.15)" />
        <StatCard icon={CalendarCheck} label={t('totalBookings')} value={MOCK_STATS.totalBookings} change="+8%" up color="#22C55E" bg="rgba(34,197,94,0.15)" />
        <StatCard icon={DollarSign} label={t('totalRevenue')} value={`৳${(MOCK_STATS.totalRevenue/1000).toFixed(0)}K`} change="+15%" up color="#F59E0B" bg="rgba(245,158,11,0.15)" />
        <StatCard icon={Users} label={t('totalCustomers')} value={MOCK_STATS.totalCustomers} change="+6%" up color="#06B6D4" bg="rgba(6,182,212,0.15)" />
      </div>

      {/* Second Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.25rem', marginBottom: '1.5rem' }}>
        <StatCard icon={Compass} label="Tour Guides" value={MOCK_STATS.totalGuides} color="#8B5CF6" bg="rgba(139,92,246,0.15)" />
        <StatCard icon={Clock} label="Pending Bookings" value={MOCK_STATS.pendingBookings} color="#F59E0B" bg="rgba(245,158,11,0.15)" />
        <StatCard icon={CheckCircle} label="Completed Tours" value={MOCK_STATS.completedTours} color="#22C55E" bg="rgba(34,197,94,0.15)" />
        <StatCard icon={XCircle} label="Cancelled Tours" value={MOCK_STATS.cancelledTours} color="#EF4444" bg="rgba(239,68,68,0.15)" />
      </div>

      {/* Charts Row 1 */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.25rem', marginBottom: '1.5rem' }}>
        {/* Revenue Chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-title">Monthly Revenue & Bookings</div>
              <div className="chart-subtitle">Jan – Dec 2024</div>
            </div>
            <select className="filter-select" style={{ padding: '0.35rem 0.65rem', fontSize: '0.75rem' }}>
              <option>2024</option><option>2023</option>
            </select>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={MONTHLY_REVENUE}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="bkGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22C55E" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#22C55E" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="month" tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
              <YAxis tick={{ fill: 'var(--text-3)', fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Area type="monotone" dataKey="revenue" stroke="#6366F1" fill="url(#revGrad)" name="Revenue (৳)" strokeWidth={2} />
              <Area type="monotone" dataKey="bookings" stroke="#22C55E" fill="url(#bkGrad)" name="Bookings" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Booking Status Pie */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-title">Booking Status</div>
              <div className="chart-subtitle">Current distribution</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={pieData} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} dataKey="value">
                {pieData.map((_, i) => <Cell key={i} fill={['#22C55E', '#F59E0B', '#EF4444'][i]} />)}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.5rem' }}>
        {/* Popular Destinations */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-title">Popular Destinations</div>
              <div className="chart-subtitle">By visitor count</div>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={TOP_DESTINATIONS} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis type="number" tick={{ fill: 'var(--text-3)', fontSize: 10 }} />
              <YAxis dataKey="name" type="category" tick={{ fill: 'var(--text-3)', fontSize: 10 }} width={90} />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="visits" fill="#6366F1" radius={[0, 4, 4, 0]} name="Visitors" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Packages Bar */}
        <div className="chart-card">
          <div className="chart-card-header">
            <div>
              <div className="chart-title">Top Selling Packages</div>
              <div className="chart-subtitle">Bookings this month</div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.5rem' }}>
            {[
              { name: "Cox's Bazar Sea Tour", value: 148, pct: 95 },
              { name: "Sundarbans Adventure", value: 112, pct: 72 },
              { name: "Bandarban Hill Trek", value: 98, pct: 63 },
              { name: "Sylhet Tea Tour", value: 87, pct: 56 },
              { name: "Sajek Valley Sunrise", value: 76, pct: 49 },
            ].map((p, i) => (
              <div key={i}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-2)', fontWeight: 500 }}>{p.name}</span>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text)', fontWeight: 700 }}>{p.value}</span>
                </div>
                <div className="progress">
                  <div className="progress-bar" style={{ width: `${p.pct}%`, background: COLORS[i] }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Tables */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem', marginBottom: '1.5rem' }}>
        {/* Recent Bookings */}
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Recent Bookings</h3>
            <Link to="/bookings" style={{ fontSize: '0.78rem', color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View All <ArrowRight size={12} /></Link>
          </div>
          {recentBookings.map(b => (
            <div key={b.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.65rem 0', borderBottom: '1px solid var(--border)' }}>
              <div>
                <p style={{ fontSize: '0.82rem', fontWeight: 600 }}>{b.id}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{b.customer}</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', textAlign: 'right' }}>
                <div>
                  <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--warning)' }}>৳{b.amount.toLocaleString()}</p>
                  <span className={`badge badge-${b.status === 'Completed' ? 'success' : b.status === 'Pending' ? 'warning' : b.status === 'Confirmed' ? 'info' : 'danger'}`}>{b.status}</span>
                </div>
                {/* PDF Ticket Action */}
                <button
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedBooking(b)}
                  style={{ padding: '0.35rem 0.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  title="Generate Ticket Pass"
                >
                  <Ticket size={13} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Latest Customers */}
        <div className="card" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Latest Customers</h3>
            <Link to="/customers" style={{ fontSize: '0.78rem', color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View All <ArrowRight size={12} /></Link>
          </div>
          {latestCustomers.map(c => (
            <div key={c.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 0', borderBottom: '1px solid var(--border)' }}>
              <div className="avatar avatar-sm">{c.name.charAt(0)}</div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '0.82rem', fontWeight: 600 }}>{c.name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>{c.email}</p>
              </div>
              <span className={`badge badge-${c.status === 'Active' ? 'success' : 'danger'}`}>{c.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Latest Reviews */}
      <div className="card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h3 style={{ fontSize: '0.95rem', fontWeight: 700 }}>Latest Reviews</h3>
          <Link to="/reviews" style={{ fontSize: '0.78rem', color: 'var(--primary)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>View All <ArrowRight size={12} /></Link>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
          {latestReviews.map(r => (
            <div key={r.id} style={{ background: 'var(--bg-3)', borderRadius: 'var(--r)', padding: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                <div className="avatar avatar-sm">{r.customer.charAt(0)}</div>
                <div>
                  <p style={{ fontSize: '0.82rem', fontWeight: 600 }}>{r.customer}</p>
                  <div className="stars">{'⭐'.repeat(r.rating)}</div>
                </div>
                <span className={`badge badge-${r.status === 'Published' ? 'success' : r.status === 'Pending' ? 'warning' : 'danger'}`} style={{ marginLeft: 'auto' }}>{r.status}</span>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-3)', lineHeight: 1.5 }}>{r.comment}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Ticket Pass Modal */}
      <DigitalTicketModal
        isOpen={!!selectedBooking}
        onClose={() => setSelectedBooking(null)}
        booking={selectedBooking}
      />
    </div>
  );
};

export default Dashboard;
