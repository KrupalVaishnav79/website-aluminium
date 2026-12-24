import { useState } from 'react';
import { Leaf, Zap, Flame, ArrowRight, Sparkles } from 'lucide-react';
import { SCRAP_GRADES } from '../data/recyclingData';

const WEIGHT_PRESETS = [500, 1000, 5000, 10000, 25000];

export default function ScrapSimulator({ onSelectBatch }) {
  const [selectedId, setSelectedId] = useState(SCRAP_GRADES[0].id);
  const [weightKg, setWeightKg] = useState(5000);

  const activeGrade =
    SCRAP_GRADES.find((g) => g.id === selectedId) || SCRAP_GRADES[0];

  const recoveredIngotKg = Math.round((weightKg * activeGrade.yieldPct) / 100);
  const co2SavedKg = Math.round(weightKg * activeGrade.co2PerKg);
  // Primary aluminium takes ~14.5 kWh/kg; secondary takes ~0.7 kWh/kg -> ~13.8 kWh/kg saved
  const energySavedMwh = ((weightKg * 13.8) / 1000).toFixed(1);

  const handleLockBatch = () => {
    if (onSelectBatch) {
      onSelectBatch({
        gradeName: `${activeGrade.name} (${activeGrade.code})`,
        weightKg,
      });
    }
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="simulator" className="section">
      <div className="container">
        <div className="section-header reveal">
          <span className="eyebrow">Interactive Yield &amp; Impact Simulator</span>
          <h2 className="section-title">
            Calculate your scrap-to-ingot recovery in real time
          </h2>
          <p className="section-subtitle">
            Select your aluminium scrap grade and batch weight to estimate molten metal recovery,
            CO₂ savings, and target alloy output before scheduling a pickup.
          </p>
        </div>

        <div className="metal-panel simulator-panel reveal">
          <div className="simulator-grid">
            <div>
              <div style={{ marginBottom: '1.5rem' }}>
                <span className="field-label">1. Choose Scrap Grade</span>
                <div className="grade-pills" role="radiogroup" aria-label="Aluminium scrap grade">
                  {SCRAP_GRADES.map((grade) => (
                    <button
                      key={grade.id}
                      type="button"
                      className={`grade-pill ${grade.id === selectedId ? 'active' : ''}`}
                      onClick={() => setSelectedId(grade.id)}
                    >
                      {grade.name}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                  }}
                >
                  <label htmlFor="batch-weight-slider" className="field-label">
                    2. Batch Weight
                  </label>
                  <span
                    className="mono"
                    style={{ fontWeight: 700, fontSize: '1.15rem', color: '#0A0D10' }}
                  >
                    {weightKg.toLocaleString('en-IN')} kg (
                    {(weightKg / 1000).toFixed(1)} MT)
                  </span>
                </div>

                <input
                  id="batch-weight-slider"
                  type="range"
                  min={250}
                  max={30000}
                  step={250}
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="range-slider"
                />

                <div className="preset-row">
                  {WEIGHT_PRESETS.map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      className={`preset-btn ${weightKg === preset ? 'active' : ''}`}
                      onClick={() => setWeightKg(preset)}
                    >
                      {preset >= 1000 ? `${preset / 1000} MT` : `${preset} kg`}
                    </button>
                  ))}
                </div>
              </div>

              <div
                style={{
                  padding: '1rem 1.15rem',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.72)',
                  border: '1px solid rgba(10,13,16,0.12)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                  }}
                >
                  <span>{activeGrade.code}</span>
                  <span>Turnaround: {activeGrade.turnaround}</span>
                </div>
                <p style={{ fontSize: '0.9rem' }}>{activeGrade.description}</p>
              </div>
            </div>

            <div>
              <div className="sim-results">
                <div className="sim-metric">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: '#4B5563',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <Flame size={15} />
                    Estimated Molten Yield
                  </div>
                  <div className="sim-metric-val">
                    {recoveredIngotKg.toLocaleString('en-IN')} kg
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', marginTop: '0.2rem' }}>
                    {activeGrade.yieldPct}% recovery rate
                  </div>
                </div>

                <div className="sim-metric">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: '#4B5563',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <Leaf size={15} color="#047857" />
                    CO₂ Emissions Saved
                  </div>
                  <div className="sim-metric-val eco">
                    {(co2SavedKg / 1000).toFixed(1)} t
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', marginTop: '0.2rem' }}>
                    {co2SavedKg.toLocaleString('en-IN')} kg CO₂e avoided
                  </div>
                </div>

                <div className="sim-metric">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: '#4B5563',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <Zap size={15} color="#B45309" />
                    Grid Energy Saved
                  </div>
                  <div className="sim-metric-val">{energySavedMwh} MWh</div>
                  <div className="mono" style={{ fontSize: '0.78rem', marginTop: '0.2rem' }}>
                    95% vs. primary bauxite
                  </div>
                </div>

                <div className="sim-metric">
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      color: '#4B5563',
                      marginBottom: '0.35rem',
                    }}
                  >
                    <Sparkles size={15} />
                    Target Output Alloy
                  </div>
                  <div
                    className="sim-metric-val"
                    style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)', paddingTop: '0.2rem' }}
                  >
                    {activeGrade.outputAlloy}
                  </div>
                  <div className="mono" style={{ fontSize: '0.78rem', marginTop: '0.25rem' }}>
                    Spectro-certified heat
                  </div>
                </div>
              </div>

              <button
                type="button"
                id="lock-batch-btn"
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '1.15rem' }}
                onClick={handleLockBatch}
              >
                Lock This {weightKg >= 1000 ? `${(weightKg / 1000).toFixed(1)} MT` : `${weightKg} kg`} Batch for Pickup
                <ArrowRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
