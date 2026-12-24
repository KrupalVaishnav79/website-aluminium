import { useNavigate } from 'react-router-dom';
import ScrapSimulator from '../components/ScrapSimulator';
import { SCRAP_GRADES } from '../data/recyclingData';

export default function GradesPage() {
  const navigate = useNavigate();

  const handleLockBatch = ({ gradeName, weightKg }) => {
    navigate('/contact', {
      state: { gradeName, weightKg },
    });
  };

  return (
    <div className="page-enter">
      {/* ACCEPTED SCRAP GRADES MATRIX */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Scrap Grades We Collect</span>
            <h1 className="section-title">
              Transparent grading &amp; competitive spot rates
            </h1>
            <p className="section-subtitle">
              We procure all industrial and commercial aluminium scrap grades with instant digital
              weighbridge settlement.
            </p>
          </div>

          <div className="grades-grid">
            {SCRAP_GRADES.map((grade) => (
              <article key={grade.id} className="metal-card grade-card">
                <div className="grade-top">
                  <span className="grade-code">{grade.code}</span>
                  <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                    ~{grade.yieldPct}% Yield
                  </span>
                </div>
                <h2 style={{ fontSize: '1.22rem' }}>{grade.name}</h2>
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
                  <button
                    type="button"
                    onClick={() =>
                      handleLockBatch({
                        gradeName: `${grade.name} (${grade.code})`,
                        weightKg: 5000,
                      })
                    }
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      textDecoration: 'underline',
                      textUnderlineOffset: '3px',
                    }}
                  >
                    Sell Batch →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* UNIQUE INTERACTIVE YIELD & CARBON SIMULATOR */}
      <ScrapSimulator onSelectBatch={handleLockBatch} />
    </div>
  );
}
