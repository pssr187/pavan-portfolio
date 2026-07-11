import React, { useEffect, useState, useRef } from 'react';
import { journeyStages } from '../data/portfolioData';

const DevelopmentJourney = () => {
  const [activeStage, setActiveStage] = useState(0);
  const containerRef = useRef(null);
  const stageRefs = useRef([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      
      const containerRect = containerRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      
      // Calculate how far down the timeline the viewport center is
      const midPoint = viewportHeight * 0.45;
      
      let currentActive = 0;
      stageRefs.current.forEach((el, index) => {
        if (!el) return;
        const rect = el.getBoundingClientRect();
        if (rect.top <= midPoint) {
          currentActive = index;
        }
      });
      
      setActiveStage(currentActive);
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('resize', handleScroll);
    // Initial check
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Calculate timeline height percentage based on active index
  const progressHeight = (activeStage / (journeyStages.length - 1)) * 100;

  return (
    <section id="journey" className="journey-section" ref={containerRef}>
      <div className="bg-grid-overlay" />
      <div className="glow-blur" style={{ bottom: '25%', left: '5%' }} />

      <div className="section">
        <div className="section-meta">04 // JOURNEY</div>
        <h2 className="section-title">
          FROM LOGIC<br />
          <span className="text-gradient">TO INTELLIGENT SOFTWARE.</span>
        </h2>

        <div className="journey-timeline-wrapper">
          {/* Main timeline track lines */}
          <div className="journey-track-line">
            <div 
              className="journey-progress-line"
              style={{ height: `${progressHeight}%` }}
            />
          </div>

          {/* Timeline stages */}
          <div className="journey-stages-container">
            {journeyStages.map((stage, idx) => {
              const isActive = idx <= activeStage;
              const isCurrent = idx === activeStage;
              
              return (
                <div 
                  key={stage.id} 
                  className={`journey-stage-item ${isActive ? 'active' : ''} ${isCurrent ? 'current' : ''}`}
                  ref={(el) => (stageRefs.current[idx] = el)}
                >
                  {/* Floating timeline dot */}
                  <div className="journey-node-marker">
                    <span className="journey-node-inner"></span>
                  </div>

                  <div className="journey-stage-card glass-card">
                    <div className="journey-card-header">
                      <span className="stage-num mono">{stage.id}</span>
                      <h3 className="stage-title">{stage.title}</h3>
                    </div>
                    <p className="stage-desc">{stage.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .journey-section {
          position: relative;
          background-color: var(--bg-primary);
          overflow: hidden;
          border-bottom: 1px solid var(--border-color);
        }

        .journey-timeline-wrapper {
          position: relative;
          max-width: 800px;
          margin: 4rem auto 0;
          padding-left: 3rem;
        }

        /* Timeline Track lines */
        .journey-track-line {
          position: absolute;
          left: 11px;
          top: 0;
          bottom: 0;
          width: 2px;
          background-color: rgba(255, 255, 255, 0.04);
          z-index: 1;
        }

        .journey-progress-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          background: linear-gradient(to bottom, var(--accent-primary) 0%, var(--accent-secondary) 100%);
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.3);
          transition: height 0.6s cubic-bezier(0.16, 1, 0.3, 1);
          z-index: 2;
        }

        .journey-stages-container {
          display: flex;
          flex-direction: column;
          gap: 3.5rem;
          position: relative;
          z-index: 2;
        }

        .journey-stage-item {
          position: relative;
          transition: transform 0.4s ease, opacity 0.4s ease;
        }

        /* Nodes markers */
        .journey-node-marker {
          position: absolute;
          left: -3rem;
          top: 2rem;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background-color: var(--bg-primary);
          border: 2px solid rgba(255, 255, 255, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
          z-index: 5;
        }

        .journey-node-inner {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: rgba(255, 255, 255, 0.08);
          transition: background-color 0.4s ease, transform 0.4s ease;
        }

        /* Active Timeline node styling */
        .journey-stage-item.active .journey-node-marker {
          border-color: var(--accent-primary);
          box-shadow: 0 0 12px rgba(56, 189, 248, 0.25);
        }

        .journey-stage-item.active .journey-node-inner {
          background-color: var(--accent-primary);
        }

        .journey-stage-item.current .journey-node-marker {
          border-color: var(--accent-highlight);
          box-shadow: 0 0 16px rgba(34, 211, 238, 0.4);
          transform: scale(1.15);
        }

        .journey-stage-item.current .journey-node-inner {
          background-color: var(--accent-highlight);
          transform: scale(1.15);
        }

        /* Stage content cards */
        .journey-stage-card {
          padding: 2.25rem;
          transform: translateY(15px);
          opacity: 0.5;
          transition: transform 0.6s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s ease, border-color 0.6s ease;
        }

        .journey-stage-item.active .journey-stage-card {
          opacity: 0.85;
          transform: translateY(0);
        }

        .journey-stage-item.current .journey-stage-card {
          opacity: 1;
          border-color: rgba(34, 211, 238, 0.25);
          background-color: rgba(255, 255, 255, 0.05);
        }

        .journey-card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 0.75rem;
        }

        .stage-num {
          font-size: 0.85rem;
          color: var(--accent-secondary);
          font-weight: 700;
        }

        .stage-title {
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
        }

        .stage-desc {
          font-size: 0.95rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }

        @media (prefers-reduced-motion: reduce) {
          .journey-progress-line {
            transition: none !important;
          }
          .journey-stage-card {
            transition: none !important;
            transform: none !important;
            opacity: 1 !important;
          }
        }
      `}</style>
    </section>
  );
};

export default DevelopmentJourney;
