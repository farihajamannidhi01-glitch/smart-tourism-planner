import React, { useState } from 'react';
import { ArrowRightLeft, DollarSign } from 'lucide-react';

const rates = {
  BDT: 1,
  USD: 0.0085,
  EUR: 0.0078,
  INR: 0.71,
};

const symbols = {
  BDT: '৳',
  USD: '$',
  EUR: '€',
  INR: '₹',
};

const CurrencyConverterModal = ({ isOpen, onClose }) => {
  const [amount, setAmount] = useState(1000);
  const [from, setFrom] = useState('BDT');
  const [to, setTo] = useState('USD');

  if (!isOpen) return null;

  // Convert amount from `from` base to BDT, then to `to`
  const amountInBDT = amount / rates[from];
  const converted = (amountInBDT * rates[to]).toFixed(2);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal modal-sm" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h3 className="modal-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            🏱 Live Currency Converter
          </h3>
          <button className="modal-close" onClick={onClose}>✕</button>
        </div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Enter Amount</label>
            <input
              type="number"
              className="form-control"
              value={amount}
              onChange={e => setAmount(Number(e.target.value))}
              placeholder="1000"
            />
          </div>

          <div className="form-row form-row-2">
            <div className="form-group">
              <label className="form-label">From Currency</label>
              <select className="form-control" value={from} onChange={e => setFrom(e.target.value)}>
                <option value="BDT">BDT (৳ Bangladesh)</option>
                <option value="USD">USD ($ USA)</option>
                <option value="EUR">EUR (€ Euro)</option>
                <option value="INR">INR (₹ India)</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">To Currency</label>
              <select className="form-control" value={to} onChange={e => setTo(e.target.value)}>
                <option value="USD">USD ($ USA)</option>
                <option value="BDT">BDT (৳ Bangladesh)</option>
                <option value="EUR">EUR (€ Euro)</option>
                <option value="INR">INR (₹ India)</option>
              </select>
            </div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, rgba(99,102,241,0.15), rgba(139,92,246,0.1))',
            border: '1px solid rgba(99,102,241,0.3)',
            borderRadius: 'var(--r-lg)',
            padding: '1.25rem',
            textAlign: 'center',
            marginTop: '1rem'
          }}>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Converted Equivalent</p>
            <h2 style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--primary-light)', marginTop: 4 }}>
              {symbols[to]} {Number(converted).toLocaleString()} {to}
            </h2>
            <p style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: 4 }}>
              1 {from} = {(rates[to] / rates[from]).toFixed(4)} {to}
            </p>
          </div>
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary w-full" onClick={onClose}>Close Converter</button>
        </div>
      </div>
    </div>
  );
};

export default CurrencyConverterModal;
