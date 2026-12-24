import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Factory,
  Layers,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';

const MARQUEE_ITEMS = [
  '6063 EXTRUSION OFFCUTS',
  'ADC12 DIE-CAST INGOTS',
  'ISRI TENSE & TAINT TABOR',
  'EC GRADE WIRE & CABLE',
  'UBC BALED CANS',
  'LM6 / LM24 CERTIFIED ALLOYS',
  '95% LOWER CARBON FOOTPRINT',
  'DIGITAL WEIGHBRIDGE & OES LAB',
];

export default function HomePage() {
  return (
    <div className="page-enter">
      {/* HERO SECTION */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="eyebrow">NECTAR SOLUTIONS LLP</span>
            <h1 className="hero-title">
              Turning Aluminium Waste Into Precision Ingots.
            </h1>
            <p className="hero-desc">
              We collect industrial aluminium waste, extrusion offcuts, and post-consumer aluminium
              across India—refining every batch into spectro-certified ingots and billets with
              95% less energy than primary smelting.
            </p>

            <div className="hero-cta-row">
              <Link to="/process" className="btn btn-primary" id="hero-process-btn">
                Explore Our Process
                <ArrowRight size={17} />
              </Link>
              <Link to="/about" className="btn btn-secondary" id="hero-about-btn">
                About &amp; Vision
              </Link>
            </div>

            <div className="hero-stats">
              <div className="stat-box">
                <div className="stat-value">95%</div>
                <div className="stat-label">Energy Saved vs. Primary</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">12,000+ MT</div>
                <div className="stat-label">Annual Recycling Capacity</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">99.4%</div>
                <div className="stat-label">OES Alloy Purity</div>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-frame">
              <img
                src="/images/hero-ingots.jpg"
                alt="Recycled silver aluminium ingots and extrusion billets stacked at NECTAR SOLUTIONS LLP"
              />
            </div>

            <div className="hero-float-card">
              <div>
                <div
                  className="mono"
                  style={{ fontSize: '0.72rem', fontWeight: 700, color: '#4B5563' }}
                >
                  CLOSED-LOOP METALLURGY
                </div>
                <div style={{ fontWeight: 700, fontSize: '1rem', color: '#0A0D10' }}>
                  OES Spectro-Tested ADC12, LM6 &amp; 6063
                </div>
              </div>
              <ShieldCheck size={28} color="#0A0D10" />
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE TICKER */}
      <div className="marquee-wrap" aria-label="Accepted grades and capabilities">
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span className="marquee-item" key={`${item}-${idx}`}>
              <span className="marquee-dot" aria-hidden="true" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* EXPLORE PAGES OVERVIEW */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Explore NECTAR SOLUTIONS LLP</span>
            <h2 className="section-title">
              End-to-end circular aluminium ecosystem
            </h2>
            <p className="section-subtitle">
              Navigate our dedicated divisions—from corporate vision and plant infrastructure
              to certified aluminium material grades.
            </p>
          </div>

          <div className="facility-grid">
            <article className="metal-card grade-card">
              <div className="grade-top">
                <span className="grade-code">01 / ABOUT</span>
                <Compass size={20} color="#0A0D10" />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>About Us, Vision &amp; Mission</h3>
              <p style={{ fontSize: '0.93rem', flexGrow: 1 }}>
                Discover our commitment to zero-landfill industrial metallurgy, our leadership
                values, and our long-term sustainability roadmap.
              </p>
              <Link
                to="/about"
                style={{
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginTop: '0.5rem',
                }}
              >
                Read Our Story <ArrowRight size={15} />
              </Link>
            </article>

            <article className="metal-card grade-card">
              <div className="grade-top">
                <span className="grade-code">02 / PROCESS</span>
                <Factory size={20} color="#0A0D10" />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>4-Stage Recycling &amp; Facility</h3>
              <p style={{ fontSize: '0.93rem', flexGrow: 1 }}>
                Explore how we collect, spectro-sort, smelt, and cast aluminium waste into
                certified ADC12, LM6, and 6063 billets.
              </p>
              <Link
                to="/process"
                style={{
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginTop: '0.5rem',
                }}
              >
                Explore Process <ArrowRight size={15} />
              </Link>
            </article>

            <article className="metal-card grade-card">
              <div className="grade-top">
                <span className="grade-code">03 / GRADES</span>
                <Layers size={20} color="#0A0D10" />
              </div>
              <h3 style={{ fontSize: '1.25rem' }}>Material Grades &amp; Alloys</h3>
              <p style={{ fontSize: '0.93rem', flexGrow: 1 }}>
                Browse accepted ISRI aluminium grades, recovery specifications, and the certified
                output alloys we manufacture.
              </p>
              <Link
                to="/grades"
                style={{
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  marginTop: '0.5rem',
                }}
              >
                View Grades <ArrowRight size={15} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            className="metal-panel"
            style={{
              padding: 'clamp(1.75rem, 4vw, 3rem)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '1.5rem',
            }}
          >
            <div style={{ maxWidth: '620px' }}>
              <span className="eyebrow">Connect With NECTAR SOLUTIONS LLP</span>
              <h2 className="section-title" style={{ marginTop: '0.5rem', fontSize: 'clamp(1.5rem, 2.8vw, 2.2rem)' }}>
                Partner with us for industrial aluminium recycling &amp; alloy supply
              </h2>
            </div>
            <a
              href="https://wa.me/919904708976?text=Hello%20NECTAR%20SOLUTIONS%20LLP%2C%20I%20would%20like%20to%20connect."
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MessageCircle size={18} />
              Chat on WhatsApp
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
