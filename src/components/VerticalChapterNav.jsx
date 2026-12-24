import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'sec-overview', num: '01', label: 'Overview' },
  { id: 'sec-solar', num: '02', label: '100% Solar' },
  { id: 'sec-element', num: '03', label: '13 Al Element' },
  { id: 'sec-story', num: '04', label: 'Divisions' },
];

export default function VerticalChapterNav() {
  const [activeId, setActiveId] = useState(CHAPTERS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.05 }
    );

    CHAPTERS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleJump = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <aside className="vertical-chapter-nav" aria-label="Page sections navigation">
      {CHAPTERS.map((ch) => {
        const isActive = activeId === ch.id;
        return (
          <button
            key={ch.id}
            type="button"
            className={`v-chapter-btn ${isActive ? 'active' : ''}`}
            onClick={() => handleJump(ch.id)}
          >
            <span className="v-chapter-line" aria-hidden="true" />
            <span className="v-chapter-num">{ch.num}</span>
            <span className="v-chapter-label">{ch.label}</span>
          </button>
        );
      })}
    </aside>
  );
}
