import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Process', href: '#process' },
  { label: 'Scrap Grades', href: '#grades' },
  { label: 'Yield Calculator', href: '#simulator' },
  { label: 'Facility', href: '#facility' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand" aria-label="NECTAR SOLUTIONS LLP Home">
          <div className="brand-mark" aria-hidden="true">
            NS
          </div>
          <div className="brand-text">
            <span className="brand-name">NECTAR SOLUTIONS LLP</span>
            <span className="brand-tag">Aluminium Scrap &amp; Recycling</span>
          </div>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="nav-actions">
          <a href="#contact" className="btn btn-primary desktop-only" id="nav-pickup-btn">
            Schedule Pickup
            <ArrowUpRight size={16} />
          </a>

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
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href="#contact"
            className="btn btn-primary"
            style={{ marginTop: '0.35rem' }}
            onClick={() => setMenuOpen(false)}
          >
            Schedule Scrap Pickup
            <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </header>
  );
}
