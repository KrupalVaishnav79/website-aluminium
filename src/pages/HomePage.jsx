import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Compass,
  Factory,
  Layers,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Sun,
} from 'lucide-react';
import AluminiumElementCard from '../components/AluminiumElementCard';
import VerticalChapterNav from '../components/VerticalChapterNav';
import Hero3DShowcase from '../components/Hero3DShowcase';

const MARQUEE_ITEMS = [
  '100% GREEN SOLAR POWER',
  'CLOSE TO ZERO CARBON EMISSIONS',
  '6063 EXTRUSION OFFCUTS',
  'ADC12 DIE-CAST INGOTS',
  'EC GRADE WIRE & CABLE',
  'LM6 / LM24 CERTIFIED ALLOYS',
  'SUSTAINING THE RECYCLABLE ECOSYSTEM',
  'DIGITAL WEIGHBRIDGE & OES LAB',
];

export default function HomePage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    const els = document.querySelectorAll('.editorial-slide');
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-enter">
      <VerticalChapterNav />

      {/* 01 · OVERVIEW HERO */}
      <section id="sec-overview" className="hero">
        <div className="container hero-grid">
          <div className="editorial-slide is-visible">
            <span className="eyebrow">01 · NECTAR SOLUTIONS LLP</span>
            <h1 className="hero-title">
              Converting Aluminium Waste Into Precision Ingots.
            </h1>
            <p className="hero-desc">
              We are converting aluminium waste into certified aluminium ingots using{' '}
              <strong>100% green solar power</strong>—achieving close to{' '}
              <strong>zero carbon emissions</strong> while sustaining a circular, recyclable
              ecosystem.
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
                <div className="stat-value">100%</div>
                <div className="stat-label">Green Solar Powered</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">12,000+ MT</div>
                <div className="stat-label">Annual Recycling Capacity</div>
              </div>
              <div className="stat-box">
                <div className="stat-value">~0 CO₂</div>
                <div className="stat-label">Near-Zero Carbon Aim</div>
              </div>
            </div>
          </div>

          <div className="hero-visual editorial-slide is-visible">
            <Hero3DShowcase />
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

      {/* 02 · 100% GREEN SOLAR POWER & ZERO CARBON MISSION */}
      <section id="sec-solar" className="section" style={{ paddingBottom: '1rem' }}>
        <div className="container">
          <div className="metal-panel green-solar-banner editorial-slide">
            <div>
              <span className="eyebrow">02 · 100% Green Solar &amp; Zero-Carbon Aim</span>
              <h2
                className="section-title"
                style={{ fontSize: 'clamp(1.55rem, 3vw, 2.35rem)', marginTop: '0.6rem', marginBottom: '0.85rem' }}
              >
                We are converting Aluminium Waste into Aluminium Ingots with 100% Green Solar Power.
              </h2>
              <p style={{ fontSize: '1.02rem', lineHeight: 1.7 }}>
                <strong>Our aim is to get close to zero carbon emissions</strong> while sustaining
                the recyclable aluminium ecosystem—replacing fossil-heavy primary smelting with
                clean solar-powered induction refining.
              </p>
            </div>

            <div className="green-solar-badges">
              <div className="al-fact-box">
                <Sun size={22} color="#B45309" style={{ marginBottom: '0.45rem' }} />
                <div className="al-fact-val">100% Solar</div>
                <div className="al-fact-key" style={{ marginTop: '0.2rem', marginBottom: 0 }}>
                  Clean Renewable Energy
                </div>
              </div>
              <div className="al-fact-box">
                <Leaf size={22} color="#047857" style={{ marginBottom: '0.45rem' }} />
                <div className="al-fact-val">Near-Zero</div>
                <div className="al-fact-key" style={{ marginTop: '0.2rem', marginBottom: 0 }}>
                  Carbon Emission Goal
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · INTERACTIVE PERIODIC TABLE: 13 Al ALUMINIUM PLAYGROUND */}
      <section id="sec-element" className="section">
        <div className="container">
          <div className="section-header editorial-slide">
            <span className="eyebrow">03 · Interactive Element · Periodic Table</span>
            <h2 className="section-title">
              Play with Element 13 — Aluminium (Al)
            </h2>
            <p className="section-subtitle">
              Tap or hover over the brushed-metal <strong>13 Al</strong> Periodic Table tile below
              to explore its atomic properties, 100% solar recycling advantage, and ingot alloys.
            </p>
          </div>

          <div className="metal-panel simulator-panel editorial-slide">
            <AluminiumElementCard />
          </div>
        </div>
      </section>

      {/* 04 · EXPLORE DIVISIONS */}
      <section id="sec-story" className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="section-header editorial-slide">
            <span className="eyebrow">04 · Explore NECTAR SOLUTIONS LLP</span>
            <h2 className="section-title">
              End-to-end circular aluminium ecosystem
            </h2>
            <p className="section-subtitle">
              Navigate our dedicated divisions—from corporate vision and plant infrastructure
              to certified aluminium material grades.
            </p>
          </div>

          <div className="facility-grid editorial-slide">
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

          <div className="facility-grid editorial-slide" style={{ marginTop: '2rem' }}>
            <article className="metal-card facility-card">
              <div className="facility-img">
                <img src="/images/scrap-collection.jpg" alt="Sorted aluminium feedstock and baling yard" />
              </div>
              <div className="facility-body">
                <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700 }}>COLLECTION HUB</span>
                <h3 style={{ fontSize: '1.12rem' }}>Organized Sorting &amp; Baling</h3>
              </div>
            </article>
            <article className="metal-card facility-card">
              <div className="facility-img">
                <img src="/images/furnace-smelting.jpg" alt="Solar-powered induction smelting and casting line" />
              </div>
              <div className="facility-body">
                <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700 }}>100% SOLAR SMELTING</span>
                <h3 style={{ fontSize: '1.12rem' }}>Induction Melting &amp; Refining</h3>
              </div>
            </article>
            <article className="metal-card facility-card">
              <div className="facility-img">
                <img src="/images/alloy-billets.jpg" alt="Spectro-certified aluminium billets and ingots" />
              </div>
              <div className="facility-body">
                <span className="mono" style={{ fontSize: '0.74rem', fontWeight: 700 }}>QUALITY DISPATCH</span>
                <h3 style={{ fontSize: '1.12rem' }}>Certified Ingots &amp; Billets</h3>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div
            className="metal-panel editorial-slide"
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
                Partner with us for solar-powered aluminium recycling &amp; ingot supply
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
