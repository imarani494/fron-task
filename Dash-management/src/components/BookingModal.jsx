import React, { useState } from 'react';
import { X, CheckCircle, Calendar, User, Phone, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';

const BookingModal = ({ professional, onClose }) => {
  const { addBooking } = useApp();
  const [step, setStep] = useState('form'); // 'form' | 'success'
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    userName: '',
    contactNumber: '',
    description: '',
    bookingDate: '',
  });

  const today = new Date().toISOString().split('T')[0];

  const validate = () => {
    const e = {};
    if (!form.userName.trim()) e.userName = 'Name is required';
    if (!form.contactNumber.trim()) e.contactNumber = 'Contact number is required';
    else if (!/^\d{10}$/.test(form.contactNumber.trim())) e.contactNumber = 'Enter valid 10-digit number';
    if (!form.description.trim()) e.description = 'Please describe your requirement';
    if (!form.bookingDate) e.bookingDate = 'Booking date is required';
    else if (form.bookingDate < today) e.bookingDate = 'Date must be in the future';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = () => {
    if (!validate()) return;
    const booking = addBooking({
      professional,
      userName: form.userName,
      contactNumber: form.contactNumber,
      description: form.description,
      bookingDate: form.bookingDate,
    });
    setConfirmedBooking(booking);
    setStep('success');
  };

  if (step === 'success') {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal-box" onClick={(e) => e.stopPropagation()}>
          <div className="modal-body" style={{ textAlign: 'center', padding: '2.5rem 1.5rem' }}>
            <div className="confirm-icon">
              <CheckCircle size={32} color="var(--success)" />
            </div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.4rem', marginBottom: '0.5rem' }}>Booking Confirmed!</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Your booking with <strong style={{ color: 'var(--text-primary)' }}>{professional.name}</strong> has been sent successfully.
            </p>

            <div style={{ background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '1rem', textAlign: 'left', marginBottom: '1.5rem' }}>
              <div style={{ display: 'grid', gap: '0.6rem' }}>
                {[
                  ['Booking ID', confirmedBooking?.id],
                  ['Professional', professional.name],
                  ['Role', professional.role],
                  ['Date', new Date(confirmedBooking?.bookingDate).toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })],
                  ['Status', confirmedBooking?.status],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{label}</span>
                    <span style={{ fontSize: '0.85rem', color: label === 'Status' ? 'var(--success)' : 'var(--text-primary)', fontWeight: 500 }}>{value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button className="btn btn-ghost" onClick={onClose}>Close</button>
              <button
                className="btn btn-primary"
                onClick={() => { onClose(); window.location.href = '/dashboard'; }}
              >
                View Bookings
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-title">Book {professional.name}</div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{professional.role}</div>
          </div>
          <button className="modal-close" onClick={onClose}><X size={16} /></button>
        </div>

        <div className="modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Professional rate info */}
          <div style={{ background: 'var(--bg-2)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Daily Rate</span>
            <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--accent)' }}>₹{professional.hourlyRate?.toLocaleString()}/day</span>
          </div>

          <div className="form-group">
            <label className="form-label">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><User size={13} /> Your Name *</div>
            </label>
            <input
              className="form-input"
              type="text"
              name="userName"
              placeholder="Enter your full name"
              value={form.userName}
              onChange={handleChange}
            />
            {errors.userName && <span style={{ fontSize: '0.75rem', color: 'var(--error)' }}>{errors.userName}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Phone size={13} /> Contact Number *</div>
            </label>
            <input
              className="form-input"
              type="tel"
              name="contactNumber"
              placeholder="10-digit mobile number"
              value={form.contactNumber}
              onChange={handleChange}
              maxLength={10}
            />
            {errors.contactNumber && <span style={{ fontSize: '0.75rem', color: 'var(--error)' }}>{errors.contactNumber}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Calendar size={13} /> Booking Date *</div>
            </label>
            <input
              className="form-input"
              type="date"
              name="bookingDate"
              min={today}
              value={form.bookingDate}
              onChange={handleChange}
              style={{ colorScheme: 'dark' }}
            />
            {errors.bookingDate && <span style={{ fontSize: '0.75rem', color: 'var(--error)' }}>{errors.bookingDate}</span>}
          </div>

          <div className="form-group">
            <label className="form-label">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><FileText size={13} /> Description / Requirement *</div>
            </label>
            <textarea
              className="form-textarea"
              name="description"
              placeholder="Describe your project, requirements, shoot location, etc."
              value={form.description}
              onChange={handleChange}
            />
            {errors.description && <span style={{ fontSize: '0.75rem', color: 'var(--error)' }}>{errors.description}</span>}
          </div>

          <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem' }}>
            <button className="btn btn-ghost" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
            <button className="btn btn-primary" style={{ flex: 2 }} onClick={handleSubmit}>
              Confirm Booking
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;
