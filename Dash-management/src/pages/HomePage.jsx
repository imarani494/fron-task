import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, Star, Shield, Zap, Film, Camera, Mic, Palette, Scissors } from 'lucide-react';
import data from '../data/data.json';

const roles = [
  { icon: Film, label: 'Directors', count: 2 },
  { icon: Camera, label: 'Cinematographers', count: 2 },
  { icon: Users, label: 'Asst. Directors', count: 2 },
  { icon: Palette, label: 'Production Design', count: 1 },
  { icon: Mic, label: 'Sound Designers', count: 1 },
  { icon: Scissors, label: 'Editors', count: 1 },
];

const stats = [
  { value: '500+', label: 'Verified Professionals' },
  { value: '1,200+', label: 'Projects Completed' },
  { value: '4.8★', label: 'Average Rating' },
  { value: '48hr', label: 'Avg Response Time' },
];

const features = [
  { icon: Shield, title: 'Verified Professionals', desc: 'Every crew member is manually vetted with work history verification.' },
  { icon: Star, title: 'Rating System', desc: 'Real reviews from real producers and directors post-project.' },
  { icon: Zap, title: 'Instant Booking', desc: 'Book a professional in minutes. No lengthy negotiations.' },
];

const HomePage = () => {
  const navigate = useNavigate();
  const featured = data.professionals.filter(p => p.rating >= 4.7).slice(0, 3);

  return (
    <div className="page-wrapper">
      {/* Hero */}
      <section style={{
        minHeight: '92vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '4rem 2rem 2rem',
      }}>
        {/* Background decoration */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 0,
          background: 'radial-gradient(ellipse 80% 60% at 50% -20%, rgba(255,92,53,0.12), transparent)',
        }} />
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
          background: 'linear-gradient(90deg, transparent, var(--border), transparent)',
        }} />

        <div style={{ position: 'relative', zIndex: 1, maxWidth: 800 }}>
          <div className="badge badge-warning" style={{ marginBottom: '1.5rem', fontSize: '0.78rem' }}>
            <Star size={11} fill="currentColor" /> India's Premier Film Crew Marketplace
          </div>
          <h1 style={{
            fontFamily: 'Syne, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2.4rem, 6vw, 4.2rem)',
            lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: '1.2rem',
          }}>
            Find & Book Top<br />
            <span style={{ color: 'var(--accent)' }}>Film Professionals</span>
          </h1>
          <p style={{ fontSize: '1.05rem', color: 'var(--text-secondary)', maxWidth: 560, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
            Connect with verified directors, cinematographers, ADs, editors, and more. Build your crew with confidence.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/browse')}>
              Browse Crew <ArrowRight size={18} />
            </button>
            <button className="btn btn-ghost btn-lg" onClick={() => navigate('/dashboard')}>
              My Bookings
            </button>
          </div>
        </div>
      </section>

      {/* Stats bar */}
      <section style={{ background: 'var(--bg-2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '2rem' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem', textAlign: 'center' }}>
          {stats.map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.8rem', fontWeight: 800, color: 'var(--accent)' }}>{s.value}</div>
              <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Browse by Role */}
      <section style={{ padding: '5rem 2rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '0.5rem' }}>Browse by Role</h2>
            <p style={{ color: 'var(--text-secondary)' }}>Find the right talent for every department</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '1rem' }}>
            {roles.map(({ icon: Icon, label, count }) => (
              <div
                key={label}
                className="card"
                style={{ padding: '1.5rem 1rem', textAlign: 'center', cursor: 'pointer' }}
                onClick={() => navigate(`/browse?role=${label.split(' ')[0]}`)}
              >
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(255,92,53,0.1)', border: '1px solid rgba(255,92,53,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.85rem' }}>
                  <Icon size={22} color="var(--accent)" />
                </div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.92rem', marginBottom: '0.25rem' }}>{label}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{count} available</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Professionals */}
      <section style={{ padding: '0 2rem 5rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '0.3rem' }}>Top Rated Professionals</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Hand-picked excellence from across India</p>
            </div>
            <button className="btn btn-ghost" onClick={() => navigate('/browse')}>
              View All <ArrowRight size={16} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {featured.map(pro => (
              <div
                key={pro.id}
                className="card"
                style={{ padding: '1.5rem', cursor: 'pointer' }}
                onClick={() => navigate(`/profile/${pro.id}`)}
              >
                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
                  <div className="avatar" style={{ background: pro.avatarColor }}>{pro.avatar}</div>
                  <div>
                    <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>{pro.name}</div>
                    <div style={{ fontSize: '0.82rem', color: 'var(--accent)' }}>{pro.role}</div>
                  </div>
                </div>
                <p style={{ fontSize: '0.83rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{pro.bio}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Star size={13} fill="var(--gold)" color="var(--gold)" />
                    <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>{pro.rating}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>({pro.reviews})</span>
                  </div>
                  <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, color: 'var(--accent)', fontSize: '0.95rem' }}>₹{pro.hourlyRate.toLocaleString()}/day</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section style={{ padding: '0 2rem 6rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 className="section-title" style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>Why CrewCast?</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card" style={{ padding: '2rem' }}>
                <div style={{ width: 48, height: 48, borderRadius: 12, background: 'rgba(255,92,53,0.1)', border: '1px solid rgba(255,92,53,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.25rem' }}>
                  <Icon size={22} color="var(--accent)" />
                </div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ fontSize: '0.87rem', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section style={{ padding: '0 2rem 6rem' }}>
        <div style={{ maxWidth: 1100, margin: '0 auto' }}>
          <div style={{
            background: 'linear-gradient(135deg, rgba(255,92,53,0.15), rgba(255,138,101,0.05))',
            border: '1px solid rgba(255,92,53,0.2)',
            borderRadius: 'calc(var(--radius) + 4px)',
            padding: '3.5rem 2rem',
            textAlign: 'center',
          }}>
            <h2 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '2rem', marginBottom: '0.75rem' }}>
              Ready to Build Your Crew?
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', fontSize: '1rem' }}>
              Browse 500+ verified film professionals and book in minutes.
            </p>
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/browse')}>
              Browse Crew Now <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
