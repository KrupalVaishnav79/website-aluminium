import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Phone, X } from 'lucide-react';
import { SCRAP_GRADES } from '../data/recyclingData';

const MENU_LEFT = [
  { num: '01', label: 'Process', to: '/', hash: 'ch-process', route: '/process' },
  { num: '02', label: '100% Solar', to: '/', hash: 'ch-solar', route: '/about' },
  { num: '03', label: 'Element 13 Al', to: '/', hash: 'ch-customizer', route: '/grades' },
];

const MENU_RIGHT = [
  { num: '04', label: 'Vision & Mission', to: '/about', hash: 'ch-vision', route: '/about' },
  { num: '05', label: 'Certifications', to: '/process', hash: 'ch-specs', route: '/process' },
  { num: '06', label: 'Contact', to: '/contact', hash: 'ch-contact', route: '/contact' },
];

export default function Navbar({ externalDrawerOpen, setExternalDrawerOpen }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [localDrawerOpen, setLocalDrawerOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    grade: `${SCRAP_GRADES[0].name} (${SCRAP_GRADES[0].code})`,
    message: '',
  });

  const location = useLocation();
  const navigate = useNavigate();

  const drawerOpen =
    typeof externalDrawerOpen === 'boolean' ? externalDrawerOpen : localDrawerOpen;
  const setDrawerOpen = setExternalDrawerOpen || setLocalDrawerOpen;

  const handleMenuJump = (item) => {
    setMenuOpen(false);
    if (location.pathname === '/' && item.hash) {
      const el = document.getElementById(item.hash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate(item.route);
  };

  const handleDrawerSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <header className="idx-navbar">
        <div className="idx-navbar-inner">
          {/* Left: Circular Burger + MENU */}
          <button
            type="button"
            className="idx-menu-trigger"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`idx-burger-circle ${menuOpen ? 'open' : ''}`} aria-hidden="true">
              <span />
              <span />
            </span>
            <span className="idx-nav-micro">{menuOpen ? 'CLOSE' : 'MENU'}</span>
          </button>

          {/* Center: Monogram Emblem + Brand */}
          <Link to="/" className="idx-center-brand" aria-label="NECTAR SOLUTIONS LLP Home">
            <span className="idx-monogram">NS</span>
            <span className="idx-brand-wordmark">NECTAR SOLUTIONS LLP</span>
          </Link>

          {/* Right: Call + CONTACT US Drawer Trigger */}
          <div className="idx-nav-right">
            <a
              href="tel:+919904708976"
              className="idx-call-pill"
              aria-label="Call +91 99047 08976"
              title="Call +91 99047 08976"
            >
              <Phone size={15} />
              <span className="idx-call-num">+91 99047 08976</span>
            </a>

            <button
              type="button"
              className="idx-contact-trigger"
              onClick={() => {
                setSubmitted(false);
                setDrawerOpen(true);
              }}
            >
              <span className="idx-nav-micro">CONTACT US</span>
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      </header>

      {/* Full-Screen Editorial MENU Overlay */}
      {menuOpen && (
        <div className="idx-menu-overlay" role="dialog" aria-modal="true" aria-label="Site Menu">
          <div className="idx-menu-grid">
            <div className="idx-menu-col">
              {MENU_LEFT.map((item) => (
                <button
                  key={item.num}
                  type="button"
                  className="idx-menu-link idx-menu-serif"
                  onClick={() => handleMenuJump(item)}
                >
                  <span className="idx-menu-num">{item.num} ·</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <div className="idx-menu-col">
              {MENU_RIGHT.map((item) => (
                <button
                  key={item.num}
                  type="button"
                  className="idx-menu-link idx-menu-outline"
                  onClick={() => handleMenuJump(item)}
                >
                  <span className="idx-menu-num">{item.num} ·</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="idx-menu-footer">
            <div className="idx-menu-pages">
              <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/about" onClick={() => setMenuOpen(false)}>About &amp; Vision</Link>
              <Link to="/process" onClick={() => setMenuOpen(false)}>Process &amp; Facility</Link>
              <Link to="/grades" onClick={() => setMenuOpen(false)}>Material Grades</Link>
              <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            </div>
            <div className="mono" style={{ fontSize: '0.75rem', opacity: 0.65 }}>
              NECTAR SOLUTIONS LLP · 100% GREEN SOLAR ALUMINIUM RECYCLING
            </div>
          </div>
        </div>
      )}

      {/* Slide-Over White Contact Drawer (#fo-panel-w style) */}
      {drawerOpen && (
        <div className="idx-drawer-backdrop" onClick={() => setDrawerOpen(false)}>
          <aside
            className="idx-contact-drawer"
            onClick={(e) => e.stopPropagation()}
            aria-label="Contact NECTAR SOLUTIONS LLP"
          >
            <div className="idx-drawer-head">
              <div>
                <div className="mono" style={{ fontSize: '0.72rem', color: '#656d76', fontWeight: 700 }}>
                  NECTAR SOLUTIONS LLP
                </div>
                <h2 style={{ fontSize: '1.85rem', marginTop: '0.25rem' }}>Get in touch</h2>
              </div>
              <button
                type="button"
                className="idx-drawer-close"
                aria-label="Close contact drawer"
                onClick={() => setDrawerOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            {submitted ? (
              <div style={{ paddingBlock: '3rem', textAlign: 'center' }}>
                <CheckCircle2 size={46} color="#237B53" style={{ marginInline: 'auto', marginBottom: '1rem' }} />
                <h3 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>Inquiry Received</h3>
                <p style={{ color: '#656d76', marginBottom: '1.5rem' }}>
                  Thank you, <strong>{form.name}</strong>. Our trade desk will contact you on{' '}
                  <strong>{form.phone}</strong> shortly.
                </p>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => setSubmitted(false)}
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleDrawerSubmit} className="idx-drawer-form">
                <div className="idx-field">
                  <label htmlFor="idx-name">NAME</label>
                  <input
                    id="idx-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="idx-field">
                  <label htmlFor="idx-company">COMPANY</label>
                  <input
                    id="idx-company"
                    type="text"
                    required
                    placeholder="Factory or organization name"
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                  />
                </div>
                <div className="idx-field">
                  <label htmlFor="idx-phone">PHONE / WHATSAPP</label>
                  <input
                    id="idx-phone"
                    type="tel"
                    required
                    placeholder="+91 99XXX XXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="idx-field">
                  <label htmlFor="idx-grade">SUBJECT / ALUMINIUM GRADE</label>
                  <select
                    id="idx-grade"
                    value={form.grade}
                    onChange={(e) => setForm({ ...form, grade: e.target.value })}
                  >
                    {SCRAP_GRADES.map((g) => (
                      <option key={g.id} value={`${g.name} (${g.code})`}>
                        {g.name} ({g.code})
                      </option>
                    ))}
                    <option value="Certified Alloy Ingots Supply">
                      Certified Alloy Ingots Supply
                    </option>
                  </select>
                </div>
                <div className="idx-field">
                  <label htmlFor="idx-msg">MESSAGE</label>
                  <textarea
                    id="idx-msg"
                    rows={3}
                    placeholder="Share your requirements..."
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>

                <button type="submit" className="idx-drawer-send">
                  SEND INQUIRY
                  <ArrowRight size={16} />
                </button>
              </form>
            )}
          </aside>
        </div>
      )}
    </>
  );
}
