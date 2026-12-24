import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SCRAP_GRADES } from '../data/recyclingData';

export default function GradesPage() {
  return (
    <div className="page-enter">
      {/* ACCEPTED MATERIAL GRADES MATRIX */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Material Grades We Collect</span>
            <h1 className="section-title">
              Transparent grading &amp; certified alloy output
            </h1>
            <p className="section-subtitle">
              We procure industrial and commercial aluminium grades with digital weighbridge
              documentation and spectro-verified refining.
            </p>
          </div>

          <div className="grades-grid">
            {SCRAP_GRADES.map((grade) => (
              <article key={grade.id} className="metal-card grade-card">
                <div className="grade-top">
                  <span className="grade-code">{grade.code}</span>
                  <span className="mono" style={{ fontSize: '0.82rem', fontWeight: 700 }}>
                    {grade.turnaround}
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
                  <Link
                    to="/contact"
                    style={{
                      fontSize: '0.84rem',
                      fontWeight: 700,
                      textDecoration: 'underline',
                      textUnderlineOffset: '3px',
                    }}
                  >
                    Inquire →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <div style={{ marginTop: '2.5rem', display: 'flex', justifyContent: 'center' }}>
            <Link to="/contact" className="btn btn-primary">
              Contact Our Trade Desk
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
