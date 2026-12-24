import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Leaf, MessageCircle, Sun } from 'lucide-react';
import Hero3DShowcase from '../components/Hero3DShowcase';
import AluminiumElementCard from '../components/AluminiumElementCard';
import ScrollProgressChrome from '../components/ScrollProgressChrome';
import { LIFECYCLE_STAGES, SCRAP_GRADES } from '../data/recyclingData';

export default function HomePage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [activeGradeIdx, setActiveGradeIdx] = useState(0);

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

  const activeStage = LIFECYCLE_STAGES[activeStageIdx];
  const activeGrade = SCRAP_GRADES[activeGradeIdx];

  return (
    <div className="page-enter">
      <ScrollProgressChrome />

      {/* 00 · HERO (Centered 3D Ingot + Giant Editorial Serif Title) */}
      <section id="ch-hero" className="idx-hero">
        <div className="container idx-hero-inner">
          <div className="idx-hero-3d-wrap">
            <Hero3DShowcase />
          </div>

          <div className="idx-hero-title-wrap">
            <div className="mono idx-hero-kicker">NECTAR SOLUTIONS LLP · INDIA</div>
            <h1 className="idx-hero-serif">Aluminium</h1>
            <p className="idx-hero-sub">
              100% Green Solar-Powered Aluminium Recycling &amp; Certified Ingot Manufacturing
            </p>
          </div>

          <a href="#ch-process" className="idx-scroll-cue">
            <span>SCROLL TO DISCOVER</span>
            <ArrowDown size={15} />
          </a>
        </div>
      </section>

      {/* 01 · PROCESS (Mixed Headline + 50/50 Split Hairline Selector) */}
      <section id="ch-process" className="idx-chapter">
        <div className="container">
          <div className="idx-mixed-headline editorial-slide">
            <span className="idx-title-outline">PRECISION</span>
            <span className="idx-title-connector">AND</span>
            <span className="idx-title-serif">SUSTAINABLE</span>
            <span className="idx-title-outline">RECYCLING</span>
          </div>

          <div className="idx-split-panel editorial-slide">
            <div className="idx-split-dark">
              <img
                key={activeStage.id}
                src={activeStage.image}
                alt={activeStage.imageAlt}
                className="idx-split-img"
              />
              <div className="idx-split-dark-caption">
                <span className="mono" style={{ fontSize: '0.72rem', opacity: 0.7 }}>
                  STAGE {activeStage.step} / 04
                </span>
                <p style={{ color: '#ffffff', fontSize: '0.96rem', marginTop: '0.35rem' }}>
                  {activeStage.fullDesc}
                </p>
              </div>
            </div>

            <div className="idx-split-light">
              <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: '#4B5563' }}>
                01 / 06 · 4-STAGE CLOSED LOOP
              </div>
              <h2 style={{ fontSize: 'clamp(1.65rem, 2.8vw, 2.35rem)', marginTop: '0.45rem', marginBottom: '1.5rem' }}>
                From industrial waste to spectro-certified ingots
              </h2>

              <div className="idx-hairline-list" role="tablist" aria-label="Recycling stages">
                {LIFECYCLE_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={activeStageIdx === idx}
                    className={`idx-hairline-item ${activeStageIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveStageIdx(idx)}
                  >
                    <span className="mono idx-hairline-num">{stage.step}</span>
                    <span className="idx-hairline-title">{stage.title}</span>
                    <ArrowRight size={16} className="idx-hairline-arrow" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 02 · 100% GREEN SOLAR POWER & ZERO CARBON AIM */}
      <section id="ch-solar" className="idx-chapter">
        <div className="container">
          <div className="metal-panel green-solar-banner editorial-slide">
            <div>
              <span className="eyebrow">02 / 06 · 100% GREEN SOLAR POWER</span>
              <h2
                className="section-title"
                style={{ fontSize: 'clamp(1.6rem, 3.1vw, 2.5rem)', marginTop: '0.65rem', marginBottom: '0.9rem' }}
              >
                We are converting Aluminium Waste into Aluminium Ingots with 100% Green Solar Power.
              </h2>
              <p style={{ fontSize: '1.04rem', lineHeight: 1.7 }}>
                <strong>Our aim is to get close to zero carbon emissions</strong> while sustaining
                the recyclable aluminium ecosystem—achieving 95% energy savings compared to primary
                bauxite smelting.
              </p>
            </div>

            <div className="green-solar-badges">
              <div className="al-fact-box">
                <Sun size={22} color="#B45309" style={{ marginBottom: '0.45rem' }} />
                <div className="al-fact-val">100% Solar</div>
                <div className="al-fact-key" style={{ marginTop: '0.2rem', marginBottom: 0 }}>
                  Clean Renewable Power
                </div>
              </div>
              <div className="al-fact-box">
                <Leaf size={22} color="#047857" style={{ marginBottom: '0.45rem' }} />
                <div className="al-fact-val">Near-Zero</div>
                <div className="al-fact-key" style={{ marginTop: '0.2rem', marginBottom: 0 }}>
                  Carbon Emission Aim
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 03 · INTERACTIVE ELEMENT 13 Al + ALLOY CUSTOMIZER */}
      <section id="ch-customizer" className="idx-chapter">
        <div className="container">
          <div className="idx-mixed-headline editorial-slide">
            <span className="idx-title-serif">ELEMENT 13</span>
            <span className="idx-title-connector">·</span>
            <span className="idx-title-outline">ALLOYS</span>
          </div>

          <div className="metal-panel simulator-panel editorial-slide" style={{ marginBottom: '2rem' }}>
            <AluminiumElementCard />
          </div>

          {/* Interactive Alloy / Grade Selector inspired by #cr1 customizer */}
          <div className="idx-split-panel editorial-slide">
            <div className="idx-split-light">
              <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: '#4B5563' }}>
                03 / 06 · INTERACTIVE ALLOY SELECTOR
              </div>
              <h3 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', marginTop: '0.5rem' }}>
                {activeGrade.name}
              </h3>
              <p style={{ marginTop: '0.75rem', fontSize: '0.98rem' }}>
                {activeGrade.description}
              </p>

              <div className="idx-alloy-specs">
                <div>
                  <span className="mono idx-spec-k">ISRI CODE</span>
                  <div className="idx-spec-v">{activeGrade.code}</div>
                </div>
                <div>
                  <span className="mono idx-spec-k">OUTPUT ALLOY</span>
                  <div className="idx-spec-v">{activeGrade.outputAlloy}</div>
                </div>
                <div>
                  <span className="mono idx-spec-k">RECOVERY YIELD</span>
                  <div className="idx-spec-v">{activeGrade.yieldPct}%</div>
                </div>
              </div>
            </div>

            <div className="idx-split-dark" style={{ padding: 'clamp(1.5rem, 3vw, 2.5rem)', justifyContent: 'space-between' }}>
              <div>
                <div className="mono" style={{ fontSize: '0.75rem', opacity: 0.7, marginBottom: '1rem' }}>
                  SELECT FEEDSTOCK GRADE ({activeGradeIdx + 1} / {SCRAP_GRADES.length})
                </div>
                <div className="idx-swatch-grid">
                  {SCRAP_GRADES.map((g, idx) => (
                    <button
                      key={g.id}
                      type="button"
                      className={`idx-swatch-btn ${activeGradeIdx === idx ? 'active' : ''}`}
                      onClick={() => setActiveGradeIdx(idx)}
                    >
                      <span className="mono" style={{ fontSize: '0.7rem', opacity: 0.75 }}>
                        0{idx + 1}
                      </span>
                      <span>{g.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              <Link
                to="/grades"
                className="btn btn-secondary"
                style={{ alignSelf: 'flex-start', marginTop: '1.5rem' }}
              >
                Explore All Grades
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 04 · VISION & MISSION 50/50 SPLIT */}
      <section id="ch-vision" className="idx-chapter">
        <div className="container">
          <div className="two-col-grid editorial-slide">
            <article className="idx-vision-dark">
              <div className="mono" style={{ fontSize: '0.75rem', opacity: 0.75, marginBottom: '0.75rem' }}>
                04 / 06 · OUR VISION
              </div>
              <h2 className="idx-serif-sub">
                India’s Most Trusted Closed-Loop Aluminium Partner
              </h2>
              <p style={{ color: 'rgba(255,255,255,0.82)', marginTop: '1rem', lineHeight: 1.7 }}>
                Building a zero-waste industrial metal ecosystem where every tonne of recyclable
                aluminium is recovered, refined with 100% solar energy, and returned to
                manufacturing with full chemical traceability.
              </p>
            </article>

            <article className="metal-panel" style={{ padding: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
              <div className="mono" style={{ fontSize: '0.75rem', fontWeight: 700, color: '#4B5563', marginBottom: '0.75rem' }}>
                04 / 06 · OUR MISSION
              </div>
              <h2 className="idx-serif-sub" style={{ color: '#0A0D10' }}>
                Speed, Purity &amp; Fair Value in Every Batch
              </h2>
              <p style={{ marginTop: '1rem', lineHeight: 1.7 }}>
                Delivering 24–48 hour doorstep material collection, transparent digital weighbridge
                settlements, and spectro-verified ADC12, LM6, and 6063 alloys for modern industry.
              </p>
              <Link to="/about" className="btn btn-primary" style={{ marginTop: '1.5rem' }}>
                Discover Our Company
                <ArrowRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 05 · SPECIFICATIONS & QUALITY GRID (#sp3 style) */}
      <section id="ch-specs" className="idx-chapter">
        <div className="container">
          <div className="section-header editorial-slide">
            <span className="eyebrow">05 / 06 · SPECIFICATIONS &amp; QUALITY</span>
            <h2 className="section-title">Process &amp; Metallurgical Certifications</h2>
          </div>

          <div className="facility-grid editorial-slide">
            <article className="metal-card grade-card">
              <span className="grade-code">SPECTRO LAB</span>
              <h3 style={{ fontSize: '1.25rem' }}>OES Chemical Verification</h3>
              <p style={{ fontSize: '0.93rem' }}>
                Every molten heat is tested on Optical Emission Spectrometers for Si, Fe, Cu, Mg,
                and Zn tolerances before ingot casting.
              </p>
            </article>
            <article className="metal-card grade-card">
              <span className="grade-code">TRACEABILITY</span>
              <h3 style={{ fontSize: '1.25rem' }}>Digital Weighbridge &amp; Heat Batch</h3>
              <p style={{ fontSize: '0.93rem' }}>
                100% digital weighbridge slips, GST-compliant invoicing, and stamped heat-batch
                traceability on every dispatched bundle.
              </p>
            </article>
            <article className="metal-card grade-card">
              <span className="grade-code">COMPLIANCE</span>
              <h3 style={{ fontSize: '1.25rem' }}>EPR &amp; Green Solar Standards</h3>
              <p style={{ fontSize: '0.93rem' }}>
                100% solar-powered induction refining supporting OEM Extended Producer
                Responsibility (EPR) and Scope-3 carbon reduction.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* 06 · CONTACT US (#co0 style) */}
      <section id="ch-contact" className="idx-chapter" style={{ paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
        <div className="container">
          <div className="metal-panel simulator-panel editorial-slide">
            <div className="idx-mixed-headline" style={{ marginBottom: '1.25rem' }}>
              <span className="idx-title-outline">CONTACT</span>
              <span className="idx-title-serif">US</span>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
              <p style={{ maxWidth: '58ch', fontSize: '1.05rem' }}>
                Partner with <strong>NECTAR SOLUTIONS LLP</strong> for industrial aluminium waste
                collection, solar-refined alloy ingots, and extrusion billets.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
                <Link to="/contact" className="btn btn-primary">
                  Get in Touch
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://wa.me/919904708976?text=Hello%20NECTAR%20SOLUTIONS%20LLP%2C%20I%20would%20like%20to%20connect."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  <MessageCircle size={17} />
                  WhatsApp +91 99047 08976
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
