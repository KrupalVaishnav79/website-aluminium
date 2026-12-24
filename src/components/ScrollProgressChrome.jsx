import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'ch-hero', num: '00', label: 'ALUMINIUM' },
  { id: 'ch-process', num: '01', label: 'PROCESS' },
  { id: 'ch-solar', num: '02', label: '100% SOLAR' },
  { id: 'ch-customizer', num: '03', label: 'ELEMENT 13 Al' },
  { id: 'ch-vision', num: '04', label: 'VISION & MISSION' },
  { id: 'ch-specs', num: '05', label: 'SPECIFICATIONS' },
  { id: 'ch-contact', num: '06', label: 'CONTACT' },
];

export default function ScrollProgressChrome() {
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState(CHAPTERS[0]);

  useEffect(() => {
    const handleScroll = () => {
      const max = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      setProgress(Math.min(Math.max((window.scrollY / max) * 100, 0), 100));
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const found = CHAPTERS.find((c) => c.id === entry.target.id);
            if (found) setActive(found);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* Left-edge 4px continuous scroll progress bar */}
      <div className="idx-progress-track" aria-hidden="true">
        <div
          className="idx-progress-fill"
          style={{ transform: `translateY(${progress - 100}%)` }}
        />
      </div>

      {/* Bottom-left rotated -90deg chapter pagination indicator (hidden on hero) */}
      {active.num !== '00' && (
        <div className="idx-rotated-pagi" aria-hidden="true">
          <span className="idx-pagi-num">{active.num}</span>
          <span className="idx-pagi-total">/ 06</span>
          <span className="idx-pagi-label">{active.label}</span>
        </div>
      )}
    </>
  );
}
