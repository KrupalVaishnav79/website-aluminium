import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { ArrowRight, ChevronDown, Menu, Phone, X } from 'lucide-react';

const DROPDOWN_MENUS = {
  services: {
    label: 'Services',
    to: '/process',
    items: [
      { title: 'Material Collection & Weighbridge', desc: 'Pan-India factory pickup & digital slips', to: '/process' },
      { title: 'Eddy-Current & Spectro Sorting', desc: '99.4% alloy segregation purity', to: '/process' },
      { title: 'Induction Smelting & Refining', desc: '95% energy-saving closed-loop furnaces', to: '/process' },
      { title: 'Certified Ingot & Billet Casting', desc: 'ADC12, LM6, and 6063 alloy dispatch', to: '/process' },
    ],
  },
  grades: {
    label: 'Material Grades',
    to: '/grades',
    items: [
      { title: '6063 Extrusion Offcuts', desc: 'ISRI TATA / TOTO architectural profiles', to: '/grades' },
      { title: 'Cast Aluminium & Auto Parts', desc: 'ISRI TENSE engine & die-castings', to: '/grades' },
      { title: 'EC Grade Cable & Wire', desc: 'ISRI TALON electrical conductors', to: '/grades' },
      { title: 'Sheet, UBC & CNC Turnings', desc: 'Taint Tabor, Taldon & Telic grades', to: '/grades' },
    ],
  },
  about: {
    label: 'About',
    to: '/about',
    items: [
      { title: 'About Us', desc: 'Our circular aluminium story', to: '/about' },
      { title: 'Our Vision', desc: 'Zero-waste industrial metal ecosystem', to: '/about' },
      { title: 'Our Mission', desc: 'Speed, purity & fair value in every batch', to: '/about' },
      { title: 'Four Core Pillars', desc: 'Metallurgical integrity & sustainability', to: '/about' },
    ],
  },
};

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [mobileSection, setMobileSection] = useState(null);

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="brand" aria-label="NECTAR SOLUTIONS LLP Home">
          <img
            src="/images/nectar-logo.jpg"
            alt="NECTAR SOLUTIONS LLP Logo"
            className="navbar-logo-img"
          />
          <div className="brand-text">
            <span className="brand-name">NECTAR SOLUTIONS LLP</span>
            <span className="brand-tag">Strength · Purity · Performance</span>
          </div>
        </Link>

        <nav className="nav-links" aria-label="Primary navigation">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            Home
          </NavLink>

          {Object.entries(DROPDOWN_MENUS).map(([key, group]) => (
            <div
              key={key}
              className="nav-dropdown-wrap"
              onMouseEnter={() => setOpenDropdown(key)}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to={group.to}
                className={({ isActive }) =>
                  `nav-link nav-dropdown-trigger ${isActive ? 'active' : ''}`
                }
              >
                {group.label}
                <ChevronDown size={15} />
              </NavLink>

              {openDropdown === key && (
                <div className="nav-dropdown-menu" role="menu">
                  {group.items.map((item) => (
                    <Link
                      key={item.title}
                      to={item.to}
                      className="nav-dropdown-item"
                      onClick={() => setOpenDropdown(null)}
                    >
                      <span className="nav-dropdown-title">
                        {item.title}
                        <ArrowRight size={14} />
                      </span>
                      <span className="nav-dropdown-desc">{item.desc}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <div className="nav-actions">
          <Link to="/contact" className="btn btn-primary desktop-only nav-contact-btn">
            Contact
            <ArrowRight size={15} />
          </Link>

          <a
            href="tel:+919904708976"
            className="nav-call-btn desktop-only"
            aria-label="Call +91 99047 08976"
            title="Call +91 99047 08976"
          >
            <Phone size={17} />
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
          <NavLink to="/" end onClick={() => setMenuOpen(false)}>
            Home
          </NavLink>

          {Object.entries(DROPDOWN_MENUS).map(([key, group]) => {
            const expanded = mobileSection === key;
            return (
              <div key={key} className="mobile-accordion">
                <button
                  type="button"
                  className="mobile-accordion-btn"
                  onClick={() => setMobileSection(expanded ? null : key)}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    size={16}
                    style={{
                      transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 0.2s ease',
                    }}
                  />
                </button>
                {expanded && (
                  <div className="mobile-accordion-items">
                    {group.items.map((item) => (
                      <Link
                        key={item.title}
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          <div style={{ display: 'flex', gap: '0.65rem', marginTop: '0.5rem' }}>
            <Link
              to="/contact"
              className="btn btn-primary"
              style={{ flex: 1 }}
              onClick={() => setMenuOpen(false)}
            >
              Contact
              <ArrowRight size={15} />
            </Link>
            <a
              href="tel:+919904708976"
              className="btn btn-secondary"
              aria-label="Call +91 99047 08976"
            >
              <Phone size={16} />
              Call
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
