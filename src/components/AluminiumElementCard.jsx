import { useState } from 'react';
import { Atom, Flame, Sun, Sparkles } from 'lucide-react';

const MODES = [
  {
    id: 'atomic',
    label: 'Atomic Profile',
    icon: Atom,
    facts: [
      { k: 'Atomic Number', v: '13' },
      { k: 'Atomic Mass', v: '26.982 u' },
      { k: 'Melting Point', v: '660.3 °C' },
      { k: 'Density', v: '2.70 g/cm³' },
    ],
  },
  {
    id: 'solar',
    label: '100% Solar Power',
    icon: Sun,
    facts: [
      { k: 'Furnace Energy', v: '100% Solar' },
      { k: 'Energy Saved', v: '95% vs Primary' },
      { k: 'Carbon Target', v: '~0 Emissions' },
      { k: 'Recyclability', v: 'Infinite Loop' },
    ],
  },
  {
    id: 'ingot',
    label: 'Ingot Output',
    icon: Flame,
    facts: [
      { k: 'Die-Cast Grade', v: 'ADC12 / LM24' },
      { k: 'Extrusion Grade', v: '6063 / 6061' },
      { k: 'Foundry Grade', v: 'LM6 / EC' },
      { k: 'OES Purity', v: '99.4%+' },
    ],
  },
];

export default function AluminiumElementCard() {
  const [modeIdx, setModeIdx] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [pulseCount, setPulseCount] = useState(0);

  const activeMode = MODES[modeIdx];

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -py * 10, y: px * 10 });
  };

  const handleResetTilt = () => setTilt({ x: 0, y: 0 });

  const handleTileClick = () => {
    setModeIdx((prev) => (prev + 1) % MODES.length);
    setPulseCount((c) => c + 1);
  };

  return (
    <div className="al-playground">
      <div
        className="al-element-tile"
        role="button"
        tabIndex={0}
        onClick={handleTileClick}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleTileClick();
          }
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleResetTilt}
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
        aria-label="Interactive Aluminium Element 13 Al Periodic Table Card. Click to cycle properties."
      >
        <div className="al-tile-glint" key={pulseCount} aria-hidden="true" />
        <div className="al-tile-top">
          <span className="al-atomic-num">13</span>
          <span className="al-atomic-mass">26.982</span>
        </div>

        <div className="al-symbol-wrap">
          <div className="al-symbol">Al</div>
          <div className="al-name">Aluminium</div>
          <div className="al-sub">Post-transition Metal · Group 13</div>
        </div>

        <div className="al-tap-hint">
          <Sparkles size={13} />
          Tap or hover to explore ({modeIdx + 1}/{MODES.length})
        </div>
      </div>

      <div className="al-details-panel">
        <div className="al-mode-tabs" role="tablist" aria-label="Aluminium element modes">
          {MODES.map((m, idx) => {
            const Icon = m.icon;
            return (
              <button
                key={m.id}
                type="button"
                role="tab"
                aria-selected={modeIdx === idx}
                className={`al-mode-tab ${modeIdx === idx ? 'active' : ''}`}
                onClick={() => setModeIdx(idx)}
              >
                <Icon size={14} />
                {m.label}
              </button>
            );
          })}
        </div>

        <div className="al-facts-grid">
          {activeMode.facts.map((fact) => (
            <div key={fact.k} className="al-fact-box">
              <div className="al-fact-key">{fact.k}</div>
              <div className="al-fact-val">{fact.v}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
