import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About & Vision', to: '/about' },
  { label: 'Process & Facility', to: '/process' },
  { label: 'Grades & Calculator', to: '/grades' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label="NECTAR SOLUTIONS LLP Home">
          <div className="brand-mark" aria-hidden="true">
            NS
          </div>
          <div className="brand-text">
            <span className="brand-name">NECTAR SOLUTIONS LLP</span>
            <span className="brand-tag">Aluminium Recovery &amp; Recycling</span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="btn btn-primary desktop-only" id="nav-pickup-btn">
            Schedule Pickup
            <ArrowUpRight size={16} />
          </Link>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            className="btn btn-primary"
            style={{ marginTop: '0.35rem' }}
            onClick={() => setMenuOpen(false)}
          >
            Schedule Scrap Pickup
            <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
    </header>
  );
}
