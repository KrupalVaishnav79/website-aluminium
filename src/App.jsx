import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Factory,
  MapPin,
  Phone,
  Mail,
  Recycle,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ScrapSimulator from './components/ScrapSimulator';
import {
  FACILITY_HIGHLIGHTS,
  LIFECYCLE_STAGES,
  SCRAP_GRADES,
} from './data/recyclingData';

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

export default function App() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    company: '',
    contactName: '',
    phone: '',
    city: '',
    scrapType: '6063 Extrusion Offcuts (ISRI: TATA / TOTO)',
    weightKg: '5000',
    notes: '',
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    const els = document.querySelectorAll('.reveal');
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const activeStage = LIFECYCLE_STAGES[activeStageIdx];

  const handleSelectBatchFromSim = ({ gradeName, weightKg }) => {
    setFormState((prev) => ({
      ...prev,
      scrapType: gradeName,
      weightKg: String(weightKg),
    }));
    setSubmitted(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="top">
      <Navbar />

      <main>
        {/* HERO SECTION */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="reveal is-visible">
              <span className="eyebrow">NECTAR SOLUTIONS LLP</span>
              <h1 className="hero-title">
                Turning Aluminium Scrap Into Precision Ingots.
              </h1>
              <p className="hero-desc">
                We collect industrial aluminium waste, extrusion offcuts, and post-consumer scrap
                across India—refining every batch into spectro-certified ingots and billets with
                95% less energy than primary smelting.
              </p>

              <div className="hero-cta-row">
                <a href="#contact" className="btn btn-primary" id="hero-quote-btn">
                  Schedule Scrap Pickup
                  <ArrowRight size={17} />
                </a>
                <a href="#simulator" className="btn btn-secondary" id="hero-sim-btn">
                  Try Yield Calculator
                </a>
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
                  <div className="stat-value">24–48 hr</div>
                  <div className="stat-label">Doorstep Scrap Pickup</div>
                </div>
              </div>
            </div>

            <div className="hero-visual reveal is-visible">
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

        {/* INTERACTIVE 4-STAGE LIFECYCLE */}
        <section id="process" className="section">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow">Closed-Loop Process</span>
              <h2 className="section-title">
                From factory floor scrap to certified molten metal
              </h2>
              <p className="section-subtitle">
                Every kilogram of aluminium waste is weighed, spectro-verified, smelted, and
                recast under strict metallurgical traceability.
              </p>
            </div>

            <div className="lifecycle-grid reveal">
              <div className="stage-list" role="tablist" aria-label="Recycling process stages">
                {LIFECYCLE_STAGES.map((stage, idx) => (
                  <button
                    key={stage.id}
                    type="button"
                    role="tab"
                    aria-selected={activeStageIdx === idx}
                    className={`stage-btn ${activeStageIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveStageIdx(idx)}
                  >
                    <span className="stage-num">{stage.step}</span>
                    <div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontWeight: 700,
                          fontSize: '1.08rem',
                          color: '#0A0D10',
                          marginBottom: '0.25rem',
                        }}
                      >
                        {stage.title}
                      </div>
                      <p style={{ fontSize: '0.9rem', color: '#4B5563' }}>
                        {stage.shortDesc}
                      </p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="metal-panel stage-preview" role="tabpanel">
                <div className="stage-preview-img">
                  <img
                    key={activeStage.id}
                    src={activeStage.image}
                    alt={activeStage.imageAlt}
                  />
                </div>
                <div className="stage-preview-body">
                  <div className="mono" style={{ fontSize: '0.78rem', fontWeight: 700 }}>
                    STAGE {activeStage.step} / 04
                  </div>
                  <h3 style={{ fontSize: '1.45rem' }}>{activeStage.title}</h3>
                  <p style={{ fontSize: '0.96rem' }}>{activeStage.fullDesc}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.35rem' }}>
                    {activeStage.metrics.map((metric) => (
                      <span key={metric} className="grade-code">
                        {metric}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACCEPTED SCRAP GRADES MATRIX */}
        <section id="grades" className="section">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow">Scrap Grades We Collect</span>
              <h2 className="section-title">
                Transparent grading &amp; competitive spot rates
              </h2>
              <p className="section-subtitle">
                We procure all industrial and commercial aluminium scrap grades with instant
                digital weighbridge settlement.
              </p>
            </div>

            <div className="grades-grid">
              {SCRAP_GRADES.map((grade) => (
                <article key={grade.id} className="metal-card grade-card reveal">
                  <div className="grade-top">
                    <span className="grade-code">{grade.code}</span>
                    <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                      ~{grade.yieldPct}% Yield
                    </span>
                  </div>
                  <h3 style={{ fontSize: '1.22rem' }}>{grade.name}</h3>
                  <p style={{ fontSize: '0.92rem', flexGrow: 1 }}>{grade.description}</p>
                  <div
                    style={{
                      paddingTop: '0.8rem',
                      borderTop: '1px solid rgba(10,13,16,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <span style={{ fontSize: '0.82rem', fontWeight: 600 }}>
                      Output: {grade.outputAlloy}
                    </span>
                    <a
                      href="#contact"
                      onClick={() =>
                        handleSelectBatchFromSim({
                          gradeName: `${grade.name} (${grade.code})`,
                          weightKg: 5000,
                        })
                      }
                      style={{
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        textDecoration: 'underline',
                        textUnderlineOffset: '3px',
                      }}
                    >
                      Sell Batch →
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* UNIQUE INTERACTIVE YIELD & CARBON SIMULATOR */}
        <ScrapSimulator onSelectBatch={handleSelectBatchFromSim} />

        {/* FACILITY & OUTPUT GALLERY */}
        <section id="facility" className="section">
          <div className="container">
            <div className="section-header reveal">
              <span className="eyebrow">Infrastructure &amp; Quality</span>
              <h2 className="section-title">
                Built for high-volume industrial partnerships
              </h2>
              <p className="section-subtitle">
                From automated baling and induction smelting to heat-wise spectro certificates,
                NECTAR SOLUTIONS LLP delivers reliability at scale.
              </p>
            </div>

            <div className="facility-grid">
              {FACILITY_HIGHLIGHTS.map((item) => (
                <article key={item.title} className="metal-card facility-card reveal">
                  <div className="facility-img">
                    <img src={item.image} alt={item.title} />
                  </div>
                  <div className="facility-body">
                    <span className="mono" style={{ fontSize: '0.75rem', fontWeight: 700 }}>
                      {item.tag}
                    </span>
                    <h3 style={{ fontSize: '1.18rem' }}>{item.title}</h3>
                    <p style={{ fontSize: '0.92rem' }}>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* PICKUP & QUOTE SCHEDULER */}
        <section id="contact" className="section">
          <div className="container">
            <div className="metal-panel simulator-panel reveal">
              <div className="contact-grid">
                <div>
                  <span className="eyebrow">Partner With Us</span>
                  <h2 className="section-title" style={{ marginTop: '0.6rem', marginBottom: '1rem' }}>
                    Schedule a Scrap Pickup or Request Alloy Supply
                  </h2>
                  <p style={{ marginBottom: '1.75rem' }}>
                    Share your approximate scrap grade, tonnage, and plant location. Our logistics
                    desk confirms pickup slots and live LME-linked pricing within 2 business hours.
                  </p>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <Truck size={20} />
                      <span>Dedicated Hydraulic &amp; Open-Body Fleet (1 MT – 30 MT)</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <Factory size={20} />
                      <span>Direct Mill &amp; Die-Caster Supply Contracts</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <Recycle size={20} />
                      <span>GST-Compliant Invoicing &amp; EPR Recycling Certificates</span>
                    </div>
                  </div>

                  <div
                    style={{
                      marginTop: '2rem',
                      paddingTop: '1.5rem',
                      borderTop: '1px solid rgba(10,13,16,0.12)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.65rem',
                      fontSize: '0.92rem',
                      fontWeight: 600,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <MapPin size={17} />
                      <span>Industrial Recycling Hub, Gujarat, India</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <Phone size={17} />
                      <span>+91 98765 43210</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <Mail size={17} />
                      <span>trade@nectarsolutionsllp.com</span>
                    </div>
                  </div>
                </div>

                <div>
                  {submitted ? (
                    <div
                      style={{
                        padding: '2.25rem',
                        borderRadius: '18px',
                        background: 'rgba(255,255,255,0.9)',
                        border: '1px solid rgba(10,13,16,0.2)',
                        textAlign: 'center',
                      }}
                    >
                      <CheckCircle2
                        size={44}
                        color="#047857"
                        style={{ marginInline: 'auto', marginBottom: '0.85rem' }}
                      />
                      <h3 style={{ fontSize: '1.45rem', marginBottom: '0.5rem' }}>
                        Pickup Request Logged
                      </h3>
                      <p style={{ marginBottom: '1.25rem' }}>
                        Thank you, <strong>{formState.contactName || 'Partner'}</strong>. Our
                        procurement team at <strong>NECTAR SOLUTIONS LLP</strong> has received your
                        request for{' '}
                        <strong>
                          {Number(formState.weightKg).toLocaleString('en-IN')} kg
                        </strong>{' '}
                        of <strong>{formState.scrapType}</strong>.
                      </p>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setSubmitted(false)}
                      >
                        Submit Another Batch
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="form-grid">
                      <div className="form-grid-2">
                        <div>
                          <label htmlFor="company" className="field-label">
                            Company / Factory Name
                          </label>
                          <input
                            id="company"
                            type="text"
                            required
                            className="field-input"
                            placeholder="e.g. Apex Extrusions Pvt Ltd"
                            value={formState.company}
                            onChange={(e) =>
                              setFormState({ ...formState, company: e.target.value })
                            }
                          />
                        </div>
                        <div>
                          <label htmlFor="contactName" className="field-label">
                            Your Name
                          </label>
                          <input
                            id="contactName"
                            type="text"
                            required
                            className="field-input"
                            placeholder="Full name"
                            value={formState.contactName}
                            onChange={(e) =>
                              setFormState({ ...formState, contactName: e.target.value })
                            }
                          />
                        </div>
                      </div>

                      <div className="form-grid-2">
                        <div>
                          <label htmlFor="phone" className="field-label">
                            Phone / WhatsApp
                          </label>
                          <input
                            id="phone"
                            type="tel"
                            required
                            className="field-input"
                            placeholder="+91 98XXX XXXXX"
                            value={formState.phone}
                            onChange={(e) =>
                              setFormState({ ...formState, phone: e.target.value })
                            }
                          />
                        </div>
                        <div>
                          <label htmlFor="city" className="field-label">
                            Pickup City / GIDC
                          </label>
                          <input
                            id="city"
                            type="text"
                            required
                            className="field-input"
                            placeholder="e.g. Ahmedabad, Vadodara, Rajkot"
                            value={formState.city}
                            onChange={(e) =>
                              setFormState({ ...formState, city: e.target.value })
                            }
                          />
                        </div>
                      </div>

                      <div className="form-grid-2">
                        <div>
                          <label htmlFor="scrapType" className="field-label">
                            Scrap Grade
                          </label>
                          <select
                            id="scrapType"
                            className="field-input"
                            value={formState.scrapType}
                            onChange={(e) =>
                              setFormState({ ...formState, scrapType: e.target.value })
                            }
                          >
                            {SCRAP_GRADES.map((g) => (
                              <option key={g.id} value={`${g.name} (${g.code})`}>
                                {g.name} ({g.code})
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label htmlFor="weightKg" className="field-label">
                            Estimated Weight (kg)
                          </label>
                          <input
                            id="weightKg"
                            type="number"
                            min={100}
                            required
                            className="field-input"
                            value={formState.weightKg}
                            onChange={(e) =>
                              setFormState({ ...formState, weightKg: e.target.value })
                            }
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="notes" className="field-label">
                          Additional Notes (Optional)
                        </label>
                        <textarea
                          id="notes"
                          rows={3}
                          className="field-input"
                          placeholder="Mention baled/loose condition, loading crane availability, or alloy requirement..."
                          value={formState.notes}
                          onChange={(e) =>
                            setFormState({ ...formState, notes: e.target.value })
                          }
                        />
                      </div>

                      <button type="submit" id="submit-pickup-btn" className="btn btn-primary">
                        Request Live Rate &amp; Pickup Slot
                        <ArrowRight size={17} />
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <div className="brand-name">NECTAR SOLUTIONS LLP</div>
            <p style={{ fontSize: '0.86rem', color: '#4B5563' }}>
              Industrial Aluminium Scrap Collection, Refining &amp; Certified Ingot Supply.
            </p>
          </div>
          <div className="mono" style={{ fontSize: '0.78rem', color: '#4B5563' }}>
            © {new Date().getFullYear()} NECTAR SOLUTIONS LLP. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
