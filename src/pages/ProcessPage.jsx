import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FACILITY_HIGHLIGHTS, LIFECYCLE_STAGES } from '../data/recyclingData';

export default function ProcessPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const activeStage = LIFECYCLE_STAGES[activeStageIdx];

  return (
    <div className="page-enter">
      {/* INTERACTIVE 4-STAGE LIFECYCLE */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Closed-Loop Process</span>
            <h1 className="section-title">
              From factory floor waste to certified molten metal
            </h1>
            <p className="section-subtitle">
              Every kilogram of aluminium waste is weighed, spectro-verified, smelted, and recast
              under strict metallurgical traceability.
            </p>
          </div>

          <div className="lifecycle-grid">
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
                <h2 style={{ fontSize: '1.45rem' }}>{activeStage.title}</h2>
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

      {/* FACILITY & INFRASTRUCTURE */}
      <section className="section" style={{ paddingTop: '1rem' }}>
        <div className="container">
          <div className="section-header">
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
              <article key={item.title} className="metal-card facility-card">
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

          <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
            <Link to="/grades" className="btn btn-primary">
              View Material Grades &amp; Alloys
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
