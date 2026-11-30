import React, { useState } from 'react';
import { Save } from 'lucide-react';

const SettingsPage = () => {
  const [tab, setTab] = useState('general');

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Configure system preferences and company profile</p>
        </div>
        <button className="btn btn-primary" onClick={() => alert('Settings Saved!')}><Save size={14} /> Save Changes</button>
      </div>

      <div className="tab-nav">
        {['general', 'company', 'email', 'payment', 'security'].map(t => (
          <button key={t} className={`tab-btn ${tab === t ? 'active' : ''}`} onClick={() => setTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      <div className="card">
        {tab === 'general' && (
          <div>
            <div className="form-row form-row-2">
              <div className="form-group"><label className="form-label">System Name</label><input className="form-control" defaultValue="TourGuide SaaS" /></div>
              <div className="form-group"><label className="form-label">Currency</label><select className="form-control"><option>BDT (৳)</option><option>USD ($)</option></select></div>
            </div>
            <div className="form-row form-row-2">
              <div className="form-group"><label className="form-label">Default Language</label><select className="form-control"><option>English</option><option>Bangla</option></select></div>
              <div className="form-group"><label className="form-label">Timezone</label><select className="form-control"><option>Asia/Dhaka (GMT+6)</option></select></div>
            </div>
          </div>
        )}

        {tab === 'company' && (
          <div>
            <div className="form-group"><label className="form-label">Company Name</label><input className="form-control" defaultValue="Smart Tourism Ltd." /></div>
            <div className="form-row form-row-2">
              <div className="form-group"><label className="form-label">Email</label><input className="form-control" defaultValue="support@smarttourism.com" /></div>
              <div className="form-group"><label className="form-label">Phone</label><input className="form-control" defaultValue="+880 1700 000000" /></div>
            </div>
            <div className="form-group"><label className="form-label">Address</label><textarea className="form-control" defaultValue="Dhaka, Bangladesh" rows={2} /></div>
          </div>
        )}

        {tab === 'email' && (
          <div>
            <div className="form-row form-row-2">
              <div className="form-group"><label className="form-label">SMTP Host</label><input className="form-control" defaultValue="smtp.mailtrap.io" /></div>
              <div className="form-group"><label className="form-label">SMTP Port</label><input className="form-control" defaultValue="2525" /></div>
            </div>
            <div className="form-row form-row-2">
              <div className="form-group"><label className="form-label">SMTP User</label><input className="form-control" defaultValue="user@mail.com" /></div>
              <div className="form-group"><label className="form-label">SMTP Password</label><input className="form-control" type="password" defaultValue="secret" /></div>
            </div>
          </div>
        )}

        {tab === 'payment' && (
          <div>
            <div className="form-group"><label className="form-label">bKash Merchant Number</label><input className="form-control" defaultValue="01700000000" /></div>
            <div className="form-group"><label className="form-label">Nagad Merchant Number</label><input className="form-control" defaultValue="01800000000" /></div>
            <div className="form-group"><label className="form-label">Stripe Public Key</label><input className="form-control" defaultValue="pk_test_123456" /></div>
          </div>
        )}

        {tab === 'security' && (
          <div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" className="checkbox" defaultChecked /> Enable Two-Factor Authentication (2FA)
              </label>
            </div>
            <div className="form-group">
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input type="checkbox" className="checkbox" defaultChecked /> Require Strong Passwords
              </label>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage;
