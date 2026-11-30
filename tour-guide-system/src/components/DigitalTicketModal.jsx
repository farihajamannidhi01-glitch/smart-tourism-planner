import React from 'react';
import { Download, CheckCircle, MapPin, Calendar, User, Compass } from 'lucide-react';

const DigitalTicketModal = ({ isOpen, onClose, booking }) => {
  if (!isOpen || !booking) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-md" onClick={e => e.stopPropagation()} style={{ maxWidth: 520 }}>
        <div className="modal-header">
          <h3 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            🎟️ Digital Tour Pass & Invoice
          </h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body" id="ticket-print-area">
          {/* Ticket Body */}
          <div style={{
            background: 'linear-gradient(135deg, #1E2535, #161B27)',
            border: '2px dashed var(--primary)',
            borderRadius: 'var(--r-xl)',
            padding: '1.75rem',
            position: 'relative',
            boxShadow: 'var(--shadow-lg)'
          }}>
            {/* Header / Brand */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1rem' }}>
              <div>
                <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary-light)' }}>TourGuide SaaS</h2>
                <p style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>VIP Travel Pass #{booking.id}</p>
              </div>
              <span className="badge badge-success" style={{ fontSize: '0.75rem' }}>✓ CONFIRMED PASS</span>
            </div>

            {/* Tour Info */}
            <div style={{ marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text)' }}>{booking.package}</h3>
              <p style={{ fontSize: '0.82rem', color: 'var(--text-2)', marginTop: 4, display: 'flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={13} color="var(--primary)" /> Cox's Bazar, Bangladesh
              </p>
            </div>

            {/* Key Details Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'var(--card)', padding: '1rem', borderRadius: 'var(--r-lg)', marginBottom: '1.25rem' }}>
              <div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', textTransform: 'uppercase' }}>Passenger Name</p>
                <p style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--text)' }}>{booking.customer}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', textTransform: 'uppercase' }}>Tour Guide Assigned</p>
                <p style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--accent)' }}>{booking.guide || 'Rahim Ahmed'}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', textTransform: 'uppercase' }}>Start Date</p>
                <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-2)' }}>{booking.startDate || '2024-08-15'}</p>
              </div>
              <div>
                <p style={{ fontSize: '0.7rem', color: 'var(--text-3)', textTransform: 'uppercase' }}>Total Amount Paid</p>
                <p style={{ fontSize: '0.95rem', fontWeight: 800, color: 'var(--warning)' }}>৳{booking.amount?.toLocaleString()}</p>
              </div>
            </div>

            {/* QR Mock */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-3)' }}>
                Scan at entry check-in.<br />
                Valid for {booking.people || 2} Explorers.
              </div>
              <div style={{
                width: 64, height: 64, background: '#FFF', borderRadius: 8, padding: 4,
                display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 2
              }}>
                {Array.from({ length: 16 }).map((_, i) => (
                  <div key={i} style={{ background: i % 2 === 0 || i % 5 === 0 ? '#000' : '#FFF', borderRadius: 1 }} />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={handlePrint}>
            <Download size={14} /> Print / Save Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default DigitalTicketModal;
