import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, Calendar, User, Phone, FileText, CheckCircle, Clock, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const DashboardPage = () => {
  const { bookings } = useApp();
  const navigate = useNavigate();

  const formatDate = (iso) => {
    if (!iso) return '—';
    return new Date(iso).toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const formatCreated = (iso) => {
    if (!iso) return '';
    return new Date(iso).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="page-wrapper">
      <div style={{ maxWidth: 960, margin: '0 auto', padding: '1.5rem 1.5rem 5rem' }}>

        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={13} className="sep" />
          <span className="current">My Bookings</span>
        </nav>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.8rem', marginBottom: '0.3rem' }}>My Bookings</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
              {bookings.length} booking{bookings.length !== 1 ? 's' : ''} in your account
            </p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/browse')}>
            Book Someone New <ArrowRight size={16} />
          </button>
        </div>

        {bookings.length === 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '50vh', gap: '1rem', textAlign: 'center' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--bg-3)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '0.5rem' }}>
              <Calendar size={36} color="var(--text-muted)" />
            </div>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.25rem', color: 'var(--text-secondary)' }}>No bookings yet</h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', maxWidth: 360 }}>
              Browse our verified film professionals and book your first crew member.
            </p>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/browse')}>
              Browse Crew <ArrowRight size={18} />
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {bookings.map((booking) => (
              <div key={booking.id} className="card" style={{ padding: '1.5rem', overflow: 'hidden', position: 'relative' }}>
                {/* Status accent line */}
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 4, background: 'var(--success)', borderRadius: '4px 0 0 4px' }} />
                <div style={{ paddingLeft: '0.75rem' }}>

                  {/* Header */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                      <div className="avatar" style={{ background: booking.professional?.avatarColor, width: 44, height: 44, fontSize: '0.9rem' }}>
                        {booking.professional?.avatar}
                      </div>
                      <div>
                        <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem' }}>{booking.professional?.name}</div>
                        <div style={{ fontSize: '0.82rem', color: 'var(--accent)' }}>{booking.professional?.role}</div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '0.3rem' }}>
                      <span className="badge badge-success">
                        <CheckCircle size={11} /> {booking.status}
                      </span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{booking.id}</span>
                    </div>
                  </div>

                  {/* Details grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem', marginBottom: '1rem' }}>
                    {[
                      { icon: User, label: 'Booked By', value: booking.userName },
                      { icon: Phone, label: 'Contact', value: booking.contactNumber },
                      { icon: Calendar, label: 'Booking Date', value: formatDate(booking.bookingDate) },
                      { icon: Clock, label: 'Booked On', value: formatCreated(booking.createdAt) },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                        <div style={{ width: 28, height: 28, borderRadius: 6, background: 'rgba(255,92,53,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '0.1rem' }}>
                          <Icon size={13} color="var(--accent)" />
                        </div>
                        <div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.1rem' }}>{label}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-primary)', fontWeight: 500 }}>{value}</div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Description */}
                  {booking.description && (
                    <div style={{ background: 'var(--bg-2)', borderRadius: 'var(--radius-sm)', padding: '0.75rem 1rem', border: '1px solid var(--border)' }}>
                      <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                        <FileText size={13} color="var(--text-muted)" style={{ marginTop: '0.15rem', flexShrink: 0 }} />
                        <div>
                          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.25rem' }}>Requirement</div>
                          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.6 }}>{booking.description}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Action */}
                  <div style={{ marginTop: '1rem', display: 'flex', justifyContent: 'flex-end' }}>
                    <button
                      className="btn btn-ghost"
                      style={{ fontSize: '0.8rem', padding: '0.4rem 0.85rem' }}
                      onClick={() => navigate(`/profile/${booking.professional?.id}`)}
                    >
                      View Profile <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
