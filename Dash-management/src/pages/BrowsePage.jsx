import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronRight, RotateCcw, Users } from 'lucide-react';
import CrewCard from '../components/CrewCard';
import data from '../data/data.json';

const BrowsePage = () => {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(true);
  const [filters, setFilters] = useState({
    role: searchParams.get('role') ? data.roles.find(r => r.startsWith(searchParams.get('role'))) || '' : '',
    location: '',
    minRating: 1,
    maxRating: 5,
  });
  const [applied, setApplied] = useState({ ...filters });

  const professionals = data.professionals;

  const filtered = useMemo(() => {
    return professionals.filter((p) => {
      const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.role.toLowerCase().includes(search.toLowerCase());
      const matchRole = !applied.role || p.role === applied.role;
      const matchLocation = !applied.location || p.location === applied.location;
      const matchRating = p.rating >= applied.minRating && p.rating <= applied.maxRating;
      return matchSearch && matchRole && matchLocation && matchRating;
    });
  }, [professionals, search, applied]);

  const handleApply = () => setApplied({ ...filters });

  const handleReset = () => {
    const def = { role: '', location: '', minRating: 1, maxRating: 5 };
    setFilters(def);
    setApplied(def);
    setSearch('');
  };

  const isFiltered = applied.role || applied.location || applied.minRating > 1 || applied.maxRating < 5;

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ maxWidth: 1300, width: '100%', margin: '0 auto', padding: '1.5rem 1.5rem 4rem', flex: 1 }}>

        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <ChevronRight size={13} className="sep" />
          <span className="current">Browse Crew</span>
        </nav>

        {/* Page Header */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: '1.8rem', marginBottom: '0.3rem' }}>Browse Film Professionals</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            {filtered.length} verified professional{filtered.length !== 1 ? 's' : ''} found
            {isFiltered && <span style={{ color: 'var(--accent)', marginLeft: '0.4rem' }}>• Filters active</span>}
          </p>
        </div>

        {/* Search bar */}
        <div style={{ position: 'relative', marginBottom: '1.5rem', display: 'flex', gap: '0.75rem' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={16} style={{ position: 'absolute', left: '0.9rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="Search by name or role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button
            className="btn btn-ghost"
            onClick={() => setFiltersOpen(!filtersOpen)}
            style={{ gap: '0.5rem', whiteSpace: 'nowrap' }}
          >
            <SlidersHorizontal size={16} />
            Filters
            {isFiltered && (
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
            )}
          </button>
        </div>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
          {/* Filter Panel */}
          {filtersOpen && (
            <aside style={{
              width: 260,
              flexShrink: 0,
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '1.25rem',
              position: 'sticky',
              top: '84px',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: '0.95rem' }}>Filters</span>
                <button
                  className="btn btn-ghost"
                  style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem', gap: '0.3rem' }}
                  onClick={handleReset}
                >
                  <RotateCcw size={12} /> Reset
                </button>
              </div>

              <div className="divider" style={{ margin: 0 }} />

              {/* Rating range */}
              <div className="form-group">
                <label className="form-label">Rating Range</label>
                <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>Min: {filters.minRating}★</div>
                    <input
                      type="range"
                      min={1} max={5} step={0.1}
                      value={filters.minRating}
                      onChange={(e) => setFilters(p => ({ ...p, minRating: parseFloat(e.target.value) }))}
                    />
                  </div>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginBottom: '0.3rem' }}>Max: {filters.maxRating}★</div>
                  <input
                    type="range"
                    min={1} max={5} step={0.1}
                    value={filters.maxRating}
                    onChange={(e) => setFilters(p => ({ ...p, maxRating: parseFloat(e.target.value) }))}
                  />
                </div>
              </div>

              <div className="divider" style={{ margin: 0 }} />

              {/* Role */}
              <div className="form-group">
                <label className="form-label">Role / Profession</label>
                <select
                  className="form-select"
                  value={filters.role}
                  onChange={(e) => setFilters(p => ({ ...p, role: e.target.value }))}
                >
                  <option value="">All Roles</option>
                  {data.roles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>

              <div className="divider" style={{ margin: 0 }} />

              {/* Location */}
              <div className="form-group">
                <label className="form-label">Location</label>
                <select
                  className="form-select"
                  value={filters.location}
                  onChange={(e) => setFilters(p => ({ ...p, location: e.target.value }))}
                >
                  <option value="">All Locations</option>
                  {data.locations.map(l => <option key={l} value={l}>{l}</option>)}
                </select>
              </div>

              <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }} onClick={handleApply}>
                Apply Filters
              </button>
            </aside>
          )}

          {/* Grid */}
          <div style={{ flex: 1, minWidth: 0 }}>
            {filtered.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon"><Users /></div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontSize: '1.1rem', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>No professionals found</h3>
                <p style={{ fontSize: '0.85rem', marginBottom: '1.25rem' }}>Try adjusting your filters or search query.</p>
                <button className="btn btn-ghost" onClick={handleReset}>
                  <RotateCcw size={15} /> Clear Filters
                </button>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: '1.1rem' }}>
                {filtered.map(pro => (
                  <CrewCard key={pro.id} professional={pro} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BrowsePage;
