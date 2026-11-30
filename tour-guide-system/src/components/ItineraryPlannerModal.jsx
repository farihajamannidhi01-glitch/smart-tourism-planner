import React, { useState } from 'react';
import { Calendar, Plus, Trash2, ArrowDown, ArrowUp, Clock, CheckCircle } from 'lucide-react';

const ItineraryPlannerModal = ({ isOpen, onClose }) => {
  const [days, setDays] = useState([
    { id: 1, dayNumber: 1, title: 'Arrival & Beach Sunset Walk', activity: 'Meet guide at airport, hotel check-in, Laboni beach sunset walk.', time: '04:00 PM' },
    { id: 2, dayNumber: 2, title: 'Inani & Himchari Hill Expedition', activity: 'Morning Drive along Marine Drive, Himchari hill climb, seafood lunch.', time: '09:00 AM' },
    { id: 3, dayNumber: 3, title: 'Maheshkhali Island Boat Tour', activity: 'Speedboat ride to Maheshkhali island, Adinath temple visit.', time: '10:00 AM' },
  ]);

  const [newTitle, setNewTitle] = useState('');
  const [newActivity, setNewActivity] = useState('');
  const [newTime, setNewTime] = useState('10:00 AM');

  if (!isOpen) return null;

  const handleAddDay = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const newDay = {
      id: Date.now(),
      dayNumber: days.length + 1,
      title: newTitle,
      activity: newActivity,
      time: newTime,
    };
    setDays([...days, newDay]);
    setNewTitle('');
    setNewActivity('');
  };

  const handleMove = (index, direction) => {
    const nextDays = [...days];
    const target = index + direction;
    if (target < 0 || target >= days.length) return;
    const temp = nextDays[index];
    nextDays[index] = nextDays[target];
    nextDays[target] = temp;
    // Re-index dayNumbers
    setDays(nextDays.map((d, i) => ({ ...d, dayNumber: i + 1 })));
  };

  const handleDelete = (id) => {
    setDays(days.filter(d => d.id !== id).map((d, i) => ({ ...d, dayNumber: i + 1 })));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-lg" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            🗺️ Interactive Tour Itinerary Planner
          </h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          {/* Add Day Form */}
          <form onSubmit={handleAddDay} style={{ background: 'var(--card)', padding: '1rem', borderRadius: 'var(--r-lg)', marginBottom: '1.5rem', border: '1px solid var(--border)' }}>
            <p style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--primary-light)', marginBottom: '0.75rem' }}>+ Add New Itinerary Schedule Day</p>
            <div className="form-row form-row-3" style={{ marginBottom: '0.75rem' }}>
              <input
                className="form-control"
                placeholder="Day Title (e.g. Coral Island Speedboat Tour)"
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                required
              />
              <input
                className="form-control"
                placeholder="Start Time (e.g. 09:30 AM)"
                value={newTime}
                onChange={e => setNewTime(e.target.value)}
              />
              <button type="submit" className="btn btn-primary" style={{ justifyContent: 'center' }}>+ Add Schedule</button>
            </div>
            <input
              className="form-control"
              placeholder="Activity details, location, highlights..."
              value={newActivity}
              onChange={e => setNewActivity(e.target.value)}
            />
          </form>

          {/* Days Timeline List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {days.map((day, index) => (
              <div key={day.id} className="card" style={{ padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: 'var(--r-lg)',
                  background: 'linear-gradient(135deg, var(--primary), var(--secondary))',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  color: 'white', flexShrink: 0, fontWeight: 800, fontSize: '0.8rem'
                }}>
                  <span>DAY</span>
                  <span style={{ fontSize: '1rem', lineHeight: 1 }}>{day.dayNumber}</span>
                </div>

                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text)' }}>{day.title}</h4>
                    <span className="badge badge-info" style={{ fontSize: '0.7rem' }}>🕒 {day.time}</span>
                  </div>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-3)', marginTop: 4 }}>{day.activity}</p>
                </div>

                {/* Move & Delete controls */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <button className="btn btn-ghost btn-sm btn-icon" onClick={() => handleMove(index, -1)} disabled={index === 0} title="Move Up"><ArrowUp size={14} /></button>
                  <button className="btn btn-ghost btn-sm btn-icon" onClick={() => handleMove(index, 1)} disabled={index === days.length - 1} title="Move Down"><ArrowDown size={14} /></button>
                  <button className="btn btn-ghost btn-sm btn-icon" style={{ color: 'var(--danger)' }} onClick={() => handleDelete(day.id)} title="Delete Day"><Trash2 size={14} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Close</button>
          <button className="btn btn-primary" onClick={() => { alert('Itinerary Saved Successfully!'); onClose(); }}>
            ✓ Save Itinerary Plan
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItineraryPlannerModal;
