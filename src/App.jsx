import { useEffect } from 'react';
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
} from 'react-router-dom';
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
      <div className="container footer-inner">
        <div>
          <div className="brand-name">NECTAR SOLUTIONS LLP</div>
          <p style={{ fontSize: '0.86rem', color: '#4B5563' }}>
            Industrial Aluminium Recovery, Refining &amp; Certified Ingot Supply.
          </p>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.88rem', fontWeight: 600 }}>
          <Link to="/">Home</Link>
          <Link to="/about">About &amp; Vision</Link>
          <Link to="/process">Process</Link>
          <Link to="/grades">Material Grades</Link>
          <Link to="/contact">Contact</Link>
        </div>

        <div className="mono" style={{ fontSize: '0.78rem', color: '#4B5563' }}>
          © {new Date().getFullYear()} NECTAR SOLUTIONS LLP.
        </div>
      </div>
    </footer>
  );
}

export default function App() {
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
