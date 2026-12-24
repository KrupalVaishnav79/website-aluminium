import { useEffect } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
import Lenis from 'lenis';
import { Mail, MapPin, Phone } from 'lucide-react';
import Navbar from './components/Navbar';
import WhatsAppButton from './components/WhatsAppButton';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ProcessPage from './pages/ProcessPage';
import GradesPage from './pages/GradesPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-col">
            <Link to="/" className="brand" style={{ marginBottom: '0.9rem' }}>
              <div className="brand-mark" aria-hidden="true">
                NS
              </div>
              <div className="brand-text">
                <span className="brand-name">NECTAR SOLUTIONS LLP</span>
                <span className="brand-tag">Aluminium Recovery &amp; Recycling</span>
              </div>
            </Link>
            <p className="footer-desc">
              Industrial aluminium waste collection, spectro-sorting, and secondary smelting
              into certified ADC12, LM6, and 6063 alloy ingots &amp; billets with 95% lower
              energy consumption.
            </p>
            <div className="footer-contact-list">
              <a href="tel:+919904708976" className="footer-contact-item">
                <Phone size={15} />
                <span>+91 99047 08976</span>
              </a>
              <a href="mailto:trade@nectarsolutionsllp.com" className="footer-contact-item">
                <Mail size={15} />
                <span>trade@nectarsolutionsllp.com</span>
              </a>
              <div className="footer-contact-item">
                <MapPin size={15} />
                <span>Industrial Recycling Hub, Gujarat, India</span>
              </div>
            </div>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Services</h3>
            <ul className="footer-links">
              <li><Link to="/process">Material Collection &amp; Weighbridge</Link></li>
              <li><Link to="/process">Eddy-Current &amp; Spectro Sorting</Link></li>
              <li><Link to="/process">Induction Smelting &amp; Refining</Link></li>
              <li><Link to="/process">Certified Ingot &amp; Billet Casting</Link></li>
              <li><Link to="/about">EPR &amp; Sustainability Compliance</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Material Grades</h3>
            <ul className="footer-links">
              <li><Link to="/grades">6063 Extrusion Offcuts</Link></li>
              <li><Link to="/grades">Cast Aluminium &amp; Auto Parts</Link></li>
              <li><Link to="/grades">EC Grade Cable &amp; Wire</Link></li>
              <li><Link to="/grades">Mixed Sheet &amp; Utensils</Link></li>
              <li><Link to="/grades">UBC Cans &amp; CNC Turnings</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3 className="footer-col-title">Company</h3>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/about">Vision &amp; Mission</Link></li>
              <li><Link to="/process">Plant Infrastructure</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="mono" style={{ fontSize: '0.78rem', color: '#4B5563' }}>
            © {new Date().getFullYear()} NECTAR SOLUTIONS LLP. All rights reserved.
          </div>
          <div className="footer-bottom-links">
            <Link to="/about">Vision &amp; Mission</Link>
            <Link to="/process">Process</Link>
            <Link to="/grades">Grades</Link>
            <Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/grades" element={<GradesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppButton />
    </BrowserRouter>
  );
}
