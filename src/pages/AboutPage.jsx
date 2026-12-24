import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Eye,
  Leaf,
  Recycle,
  ShieldCheck,
  Target,
} from 'lucide-react';

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: 'Metallurgical Integrity',
    desc: 'Every batch is OES spectrometer-verified so foundries and extruders receive exact chemical tolerances.',
  },
  {
    icon: Leaf,
    title: '95% Carbon Reduction',
    desc: 'Secondary aluminium recycling avoids energy-intensive bauxite mining and cuts industrial emissions.',
  },
  {
    icon: Recycle,
    title: 'Zero-Landfill Circularity',
    desc: 'From CNC turnings to architectural offcuts, we recover maximum metal value and recycle process dross.',
  },
  {
    icon: Award,
    title: 'Transparent Weighbridge',
    desc: 'Digital weighbridge slips, GST-compliant invoicing, and prompt LME-linked settlements with zero middlemen.',
  },
];

export default function AboutPage() {
  return (
    <div className="page-enter">
      {/* ABOUT INTRO */}
      <section className="section">
        <div className="container">
          <div className="hero-grid">
            <div>
              <span className="eyebrow">About Us</span>
              <h1 className="hero-title" style={{ fontSize: 'clamp(2.1rem, 4vw, 3.35rem)' }}>
                Engineering Circular Aluminium for Modern Industry.
              </h1>
              <p className="hero-desc">
                <strong>NECTAR SOLUTIONS LLP</strong> is an industrial aluminium collection,
                sorting, and secondary smelting enterprise built on a simple conviction: aluminium is
                infinitely recyclable—and industrial waste deserves precision engineering, not landfills.
              </p>
              <p style={{ marginBottom: '1.75rem', color: 'var(--ink-secondary)' }}>
                Partnering with extrusion plants, automotive die-casters, cable manufacturers, and
                industrial suppliers across India, we bridge the gap between factory-floor
                by-products and certified alloy ingot supply.
              </p>
              <div className="hero-cta-row" style={{ marginBottom: 0 }}>
                <Link to="/process" className="btn btn-primary">
                  See Our 4-Stage Process
                  <ArrowRight size={17} />
                </Link>
                <Link to="/contact" className="btn btn-secondary">
                  Partner With Us
                </Link>
              </div>
            </div>

            <div className="hero-image-frame">
              <img
                src="/images/alloy-billets.jpg"
                alt="Precision recycled aluminium billets and extruded profiles by NECTAR SOLUTIONS LLP"
              />
            </div>
          </div>
        </div>
      </section>

      {/* VISION & MISSION */}
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Purpose &amp; Direction</span>
            <h2 className="section-title">Our Vision &amp; Mission</h2>
            <p className="section-subtitle">
              Guided by sustainability, metallurgical accuracy, and long-term partner trust.
            </p>
          </div>

          <div className="two-col-grid">
            <article className="metal-panel" style={{ padding: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.45rem 0.9rem',
                  borderRadius: '999px',
                  background: 'rgba(10,13,16,0.08)',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  marginBottom: '1.1rem',
                }}
              >
                <Eye size={16} />
                OUR VISION
              </div>
              <h3 style={{ fontSize: '1.55rem', marginBottom: '0.85rem' }}>
                India’s Most Trusted Closed-Loop Aluminium Partner
              </h3>
              <p style={{ fontSize: '1rem', lineHeight: 1.7 }}>
                To build a zero-waste industrial metal ecosystem where every tonne of recyclable
                aluminium—whether extrusion offcuts, cast auto parts, or post-consumer cans—is
                efficiently recovered, refined, and returned to manufacturing with full chemical
                traceability and minimal carbon footprint.
              </p>
            </article>

            <article className="metal-panel" style={{ padding: 'clamp(1.5rem, 3vw, 2.5rem)' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.45rem 0.9rem',
                  borderRadius: '999px',
                  background: 'rgba(10,13,16,0.08)',
                  fontFamily: 'var(--font-mono)',
                  fontWeight: 700,
                  fontSize: '0.8rem',
                  marginBottom: '1.1rem',
                }}
              >
                <Target size={16} />
                OUR MISSION
              </div>
              <h3 style={{ fontSize: '1.55rem', marginBottom: '0.85rem' }}>
                Speed, Purity &amp; Fair Value in Every Batch
              </h3>
              <p style={{ fontSize: '1rem', lineHeight: 1.7 }}>
                To deliver 24–48 hour doorstep material collection, transparent digital weighbridge
                settlements, and induction-refined ADC12, LM6, and 6063 alloys—helping our clients
                reduce raw material costs while achieving measurable ESG and EPR targets.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What Drives Us</span>
            <h2 className="section-title">Four Pillars of NECTAR SOLUTIONS LLP</h2>
          </div>

          <div className="values-grid">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              return (
                <article key={val.title} className="metal-card grade-card">
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '10px',
                      background: '#0A0D10',
                      color: '#FFFFFF',
                      display: 'grid',
                      placeItems: 'center',
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <h3 style={{ fontSize: '1.15rem' }}>{val.title}</h3>
                  <p style={{ fontSize: '0.92rem' }}>{val.desc}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
