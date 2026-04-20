import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { MapPin, Star, Clock, CheckCircle, ChevronRight, ArrowLeft, Briefcase, Languages, Award } from 'lucide-react';
import data from '../data/data.json';
import BookingModal from '../components/BookingModal';

const ProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showBooking, setShowBooking] = useState(false);

  const professional = data.professionals.find(p => p.id === parseInt(id));

  if (!professional) {
    return (
      <div className="page-wrapper" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Syne, sans-serif', marginBottom: '1rem' }}>Professional Not Found</h2>
          <button className="btn btn-primary" onClick={() => navigate('/browse')}>Browse All Crew</button>
        </div>
      </div>
    );
  }

  const { name, role, location, rating, reviews, hourlyRate, avatar, avatarColor, verified, experience, bio, skills, portfolio, availability, languages } = professional;

  const renderStars = (r) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} size={15} fill={i < Math.floor(r) ? 'var(--gold)' : 'transparent'} color="var(--gold)" />
    ));
  };

  return (
    <div className="page-wrapper">
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '1.5rem 1.5rem 5rem' }}>

        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={13} className="sep" />
          <Link to="/browse">Browse Crew</Link>
          <ChevronRight size={13} className="sep" />
          <span className="current">{name}</span>
        </nav>

        <button className="btn btn-ghost" style={{ marginBottom: '1.5rem', padding: '0.4rem 0.8rem', fontSize: '0.82rem' }} onClick={() => navigate(-1)}>
          <ArrowLeft size={15} /> Back
        </button>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: '2rem', alignItems: 'start' }}>

          {/* Left: Main profile */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Profile header card */}
            <div className="card" style={{ padding: '2rem' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                <div className="avatar avatar-lg" style={{ background: avatarColor }}>{avatar}</div>
                <div style={{ flex: 1, minWidth: 200 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.3rem', flexWrap: 'wrap' }}>
                    <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.5rem' }}>{name}</h1>
                    {verified && (
                      <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.75rem', color: 'var(--success)' }}>
                        <CheckCircle size={14} /> Verified
                      </span>
                    )}
                  </div>
                  <div style={{ color: 'var(--accent)', fontWeight: 600, fontSize: '1rem', marginBottom: '0.75rem' }}>{role}</div>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <MapPin size={14} /> {location}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <Clock size={14} /> {experience} experience
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                      <Briefcase size={14} /> {portfolio.length} projects
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ display: 'flex' }}>{renderStars(rating)}</div>
                    <span style={{ fontWeight: 700 }}>{rating}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>({reviews} reviews)</span>
                    <span style={{ marginLeft: '0.5rem' }}>
                      {availability === 'Available'
                        ? <span className="badge badge-success">Available</span>
                        : <span className="badge badge-warning">Busy</span>
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* About */}
            <div className="card" style={{ padding: '1.75rem' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: '0.85rem' }}>About</h2>
              <p style={{ color: 'var(--text-secondary)', lineHeight: 1.75, fontSize: '0.93rem' }}>{bio}</p>
            </div>

            {/* Skills */}
            <div className="card" style={{ padding: '1.75rem' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1rem' }}>Skills & Expertise</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {skills.map(skill => (
                  <span key={skill} className="tag">{skill}</span>
                ))}
              </div>
            </div>

            {/* Portfolio */}
            <div className="card" style={{ padding: '1.75rem' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1rem' }}>
                <Award size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
                Notable Work
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {portfolio.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.65rem 0.85rem', background: 'var(--bg-2)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}>
                    <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0 }} />
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Languages */}
            <div className="card" style={{ padding: '1.75rem' }}>
              <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.05rem', marginBottom: '1rem' }}>
                <Languages size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
                Languages
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
                {languages.map(lang => (
                  <span key={lang} className="tag">{lang}</span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Booking sidebar */}
          <div style={{ position: 'sticky', top: '84px', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card" style={{ padding: '1.5rem' }}>
              <div style={{ textAlign: 'center', marginBottom: '1.25rem' }}>
                <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>
                  ₹{hourlyRate.toLocaleString()}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>per day</div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem', marginBottom: '1.25rem' }}>
                {[
                  ['Experience', experience],
                  ['Location', location],
                  ['Status', availability],
                  ['Rating', `${rating} / 5 (${reviews} reviews)`],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', padding: '0.5rem 0', borderBottom: '1px solid var(--border)' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{k}</span>
                    <span style={{ color: k === 'Status' && availability === 'Available' ? 'var(--success)' : 'var(--text-primary)', fontWeight: 500 }}>{v}</span>
                  </div>
                ))}
              </div>

              <button
                className="btn btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '0.85rem' }}
                onClick={() => setShowBooking(true)}
                disabled={availability === 'Busy'}
              >
                {availability === 'Busy' ? 'Currently Unavailable' : 'Book Now'}
              </button>

              {availability === 'Busy' && (
                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '0.5rem' }}>
                  This professional is currently on a project.
                </p>
              )}
            </div>

            {/* Quick stats */}
            <div className="card" style={{ padding: '1.25rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', textAlign: 'center' }}>
                {[
                  { val: reviews, label: 'Reviews' },
                  { val: rating + '★', label: 'Rating' },
                  { val: portfolio.length, label: 'Projects' },
                  { val: skills.length, label: 'Skills' },
                ].map(({ val, label }) => (
                  <div key={label} style={{ padding: '0.75rem', background: 'var(--bg-2)', borderRadius: 'var(--radius-sm)' }}>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1.1rem', color: 'var(--accent)' }}>{val}</div>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {showBooking && (
        <BookingModal professional={professional} onClose={() => setShowBooking(false)} />
      )}
    </div>
  );
};

export default ProfilePage;
