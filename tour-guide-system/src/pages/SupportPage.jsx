import React, { useState } from 'react';
import { HeadphonesIcon, Send, MessageSquare } from 'lucide-react';

const SupportPage = () => {
  const [tickets, setTickets] = useState([
    { id: 'TK-101', subject: 'Payment Gateway Issue on bKash', user: 'Nusrat Jahan', priority: 'High', status: 'Open', date: '2024-06-12' },
    { id: 'TK-102', subject: 'Guide Assignment Error', user: 'Arif Hossain', priority: 'Medium', status: 'In Progress', date: '2024-06-10' },
    { id: 'TK-103', subject: 'Invoice PDF Formatting', user: 'Rahim Ahmed', priority: 'Low', status: 'Closed', date: '2024-06-08' },
  ]);

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Support & Tickets</h1>
          <p className="page-subtitle">Help desk and customer support center</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert('New Ticket Modal')}><MessageSquare size={14} /> New Ticket</button>
      </div>

      <div className="table-wrapper mb-6">
        <table className="table">
          <thead>
            <tr><th>Ticket ID</th><th>Subject</th><th>Submitted By</th><th>Priority</th><th>Status</th><th>Date</th></tr>
          </thead>
          <tbody>
            {tickets.map(t => (
              <tr key={t.id}>
                <td style={{ fontWeight: 700, color: 'var(--primary)' }}>{t.id}</td>
                <td style={{ fontWeight: 600 }}>{t.subject}</td>
                <td>{t.user}</td>
                <td><span className={`badge badge-${t.priority === 'High' ? 'danger' : t.priority === 'Medium' ? 'warning' : 'info'}`}>{t.priority}</span></td>
                <td><span className={`badge badge-${t.status === 'Open' ? 'warning' : t.status === 'In Progress' ? 'info' : 'success'}`}>{t.status}</span></td>
                <td style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}>{t.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SupportPage;
