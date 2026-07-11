import React, { useEffect, useState, useRef } from 'react';

const ProblemSolving = () => {
  const [activeIdx, setActiveIdx] = useState(-1);
  const [isReduced, setIsReduced] = useState(false);
  const containerRef = useRef(null);
  const itemRefs = useRef([]);

  const sentences = [
    "FIRST, UNDERSTAND THE PROBLEM.",
    "THEN, BREAK IT INTO SMALLER PARTS.",
    "BUILD THE LOGIC.",
    "DEBUG WHAT DOESN'T WORK.",
    "UNDERSTAND WHY.",
    "IMPROVE THE SOLUTION."
  ];

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsReduced(reducedMotion);
    if (reducedMotion) return;

    const handleScroll = () => {
      const viewportCenter = window.innerHeight / 2;
      let currentActive = -1;
      let minDistance = Infinity;

      itemRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const elementCenter = rect.top + rect.height / 2;
        const distance = Math.abs(viewportCenter - elementCenter);

        // Active if it is the closest sentence to the vertical viewport center
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          if (distance < minDistance && distance < viewportCenter * 0.4) {
            minDistance = distance;
            currentActive = index;
          }
        }
      });

      setActiveIdx(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section className="philosophy-section" ref={containerRef}>
      <div className="bg-grid-overlay" style={{ opacity: 0.5 }} />
      
      <div className="section philosophy-container">
        <div className="philosophy-list">
          {sentences.map((sentence, index) => {
            const isActive = isReduced || activeIdx === index;
            return (
              <div
                key={index}
                ref={(el) => (itemRefs.current[index] = el)}
                className={`philosophy-item mono ${isActive ? 'active' : ''}`}
              >
                {sentence}
              </div>
            );
          })}
        </div>

        <div className="philosophy-final-wrapper">
          <h2 className="philosophy-final-title">
            THEN <span className="text-gradient">BUILD AGAIN.</span>
          </h2>
        </div>
      </div>

      <style>{`
        .philosophy-section {
          position: relative;
          background-color: var(--bg-primary);
          overflow: hidden;
          padding: 10rem 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .philosophy-container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 70vh;
        }

        .philosophy-list {
          display: flex;
          flex-direction: column;
          gap: 2.5rem;
          align-items: center;
          margin-bottom: 5rem;
          width: 100%;
        }

        .philosophy-item {
          font-size: clamp(1.1rem, 2.5vw, 1.8rem);
          font-weight: 700;
          color: var(--text-muted);
          opacity: 0.15;
          text-align: center;
          letter-spacing: 0.08em;
          transition: opacity 0.5s ease, transform 0.5s ease, color 0.5s ease;
          transform: scale(0.95);
        }

        .philosophy-item.active {
          opacity: 1;
          color: var(--text-primary);
          transform: scale(1.05);
          text-shadow: 0 0 15px rgba(56, 189, 248, 0.2);
        }

        /* Hover effect fallback for desktop */
        @media (pointer: fine) {
          .philosophy-item:hover {
            opacity: 0.6;
          }
        }

        .philosophy-final-wrapper {
          text-align: center;
          margin-top: 2rem;
        }

        .philosophy-final-title {
          font-size: clamp(2.5rem, 6vw, 4.5rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          text-transform: uppercase;
        }
      `}</style>
    </section>
  );
};

export default ProblemSolving;
