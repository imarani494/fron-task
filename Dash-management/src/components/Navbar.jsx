import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Film, User } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();

  return (
    // </div></div>

    <nav className="navbar">
      <Link to="/" className="nav-logo">
        CREW<span>•</span>CAST
      </Link>

      <ul className="nav-links">
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/browse">Browse Crew</NavLink></li>
        <li><NavLink to="/dashboard">My Bookings</NavLink></li>
        <li>
          <a href="#!" className="nav-cta" onClick={(e) => { e.preventDefault(); navigate('/browse'); }}>
            Hire Now
          </a>
        </li>
      </ul>

      <button
        className="btn btn-ghost"
        onClick={() => navigate('/dashboard')}
        style={{ padding: '0.4rem 0.8rem', display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem' }}
      >
        <User size={15} />
        Dashboard
      </button>
    </nav>
  );
};

export default Navbar;
