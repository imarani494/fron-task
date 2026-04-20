import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Star, Clock, CheckCircle } from 'lucide-react';

const CrewCard = ({ professional }) => {
  const navigate = useNavigate();
  const { id, name, role, location, rating, reviews, hourlyRate, avatar, avatarColor, availability, experience } = professional;

  const availabilityBadge = availability === 'Available'
    ? <span className="badge badge-success"><span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />Available</span>
    : <span className="badge badge-warning"><span style={{ width: 6, height: 6, borderRadius: '50%', background: 'currentColor', display: 'inline-block' }} />Busy</span>;

  return (
    <div
      className="card"
      style={{ padding: '1.25rem', cursor: 'pointer', position: 'relative' }}
      onClick={() => navigate(`/profile/${id}`)}
    >
      {/* Verified badge */}
      <div style={{ position: 'absolute', top: '1rem', right: '1rem' }}>
        <CheckCircle size={16} color="var(--success)" />
      </div>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div className="avatar" style={{ background: avatarColor }}>{avatar}</div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.15rem' }}>
            <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{name}</h3>
          </div>
          <p style={{ fontSize: '0.82rem', color: 'var(--accent)', fontWeight: 500 }}>{role}</p>
        </div>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <MapPin size={12} />
          {location}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
          <Clock size={12} />
          {experience}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Star size={14} fill="var(--gold)" color="var(--gold)" />
          <span style={{ fontSize: '0.9rem', fontWeight: 600, color: 'var(--text-primary)' }}>{rating}</span>
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>({reviews})</span>
        </div>
        {availabilityBadge}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
        <div>
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)' }}>₹{hourlyRate.toLocaleString()}</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>/day</span>
        </div>
        <button
          className="btn btn-primary"
          style={{ padding: '0.45rem 1rem', fontSize: '0.82rem' }}
          onClick={(e) => { e.stopPropagation(); navigate(`/profile/${id}`); }}
        >
          View Profile
        </button>
      </div>
    </div>
  );
};

export default CrewCard;
