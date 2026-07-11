import React from 'react';
import { beyondCode } from '../data/portfolioData';
import { Music, Trophy, Compass } from 'lucide-react';

const BeyondCode = () => {
  const getInterestIcon = (id) => {
    switch (id) {
      case 'music': return <Music size={28} />;
      case 'badminton': return <Trophy size={28} />;
      case 'tech': return <Compass size={28} />;
      default: return null;
    }
  };

  const getCardAccent = (id) => {
    switch (id) {
      case 'music': return 'accent-blue';
      case 'badminton': return 'accent-purple';
      case 'tech': return 'accent-cyan';
      default: return '';
    }
  };

  return (
    <section id="beyond-code" className="beyond-section">
      <div className="glow-blur" style={{ top: '30%', left: '50%', transform: 'translate(-50%, -50%)', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.1) 0%, transparent 60%)' }} />

      <div className="section">
        <div className="section-meta">05 // BEYOND CODE</div>
        <h2 className="section-title">
          THERE'S MORE TO ME<br />
          <span className="text-gradient">THAN A TERMINAL WINDOW.</span>
        </h2>

        <div className="beyond-grid">
          {beyondCode.map((item) => (
            <div key={item.id} className={`beyond-card glass-card ${getCardAccent(item.id)}`}>
              <div className="beyond-card-header">
                <span className="beyond-icon-wrapper">{getInterestIcon(item.id)}</span>
              </div>
              <h3 className="beyond-card-title">{item.title}</h3>
              <p className="beyond-card-desc">{item.description}</p>
              
              {/* Subtle decorative background vector graph */}
              <div className="beyond-card-bg-graph" aria-hidden="true">
                <div className="graph-dot dot-1"></div>
                <div className="graph-dot dot-2"></div>
                <div className="graph-line"></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .beyond-section {
          position: relative;
          background-color: var(--bg-secondary);
          overflow: hidden;
          border-bottom: 1px solid var(--border-color);
        }

        .beyond-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 3.5rem;
        }

        @media (max-width: 900px) {
          .beyond-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .beyond-card {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          min-height: 260px;
          z-index: 1;
        }

        .beyond-icon-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 54px;
          height: 54px;
          border-radius: 12px;
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          margin-bottom: 2rem;
          transition: transform 0.3s ease, border-color 0.3s ease;
        }

        /* Accent classes styling */
        .beyond-card.accent-blue .beyond-icon-wrapper {
          color: var(--accent-primary);
          border-color: rgba(56, 189, 248, 0.2);
        }
        
        .beyond-card.accent-purple .beyond-icon-wrapper {
          color: var(--accent-secondary);
          border-color: rgba(139, 92, 246, 0.2);
        }

        .beyond-card.accent-cyan .beyond-icon-wrapper {
          color: var(--accent-highlight);
          border-color: rgba(34, 211, 238, 0.2);
        }

        .beyond-card:hover .beyond-icon-wrapper {
          transform: translateY(-4px) scale(1.05);
        }

        .beyond-card.accent-blue:hover .beyond-icon-wrapper {
          border-color: var(--accent-primary);
          box-shadow: 0 0 15px rgba(56, 189, 248, 0.2);
        }

        .beyond-card.accent-purple:hover .beyond-icon-wrapper {
          border-color: var(--accent-secondary);
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.2);
        }

        .beyond-card.accent-cyan:hover .beyond-icon-wrapper {
          border-color: var(--accent-highlight);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.2);
        }

        .beyond-card-title {
          font-size: 1.2rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .beyond-card-desc {
          font-size: 0.95rem;
          line-height: 1.5;
          color: var(--text-secondary);
        }

        /* Abstract card background graphic details */
        .beyond-card-bg-graph {
          position: absolute;
          bottom: 1.5rem;
          right: 1.5rem;
          width: 80px;
          height: 30px;
          opacity: 0.2;
          pointer-events: none;
          z-index: -1;
          transition: opacity 0.3s ease;
        }

        .beyond-card:hover .beyond-card-bg-graph {
          opacity: 0.5;
        }

        .graph-line {
          position: absolute;
          bottom: 10px;
          left: 5px;
          width: 70px;
          height: 1px;
          background-color: var(--text-muted);
        }

        .graph-dot {
          position: absolute;
          width: 4px;
          height: 4px;
          border-radius: 50%;
        }

        .beyond-card.accent-blue .graph-dot { background-color: var(--accent-primary); }
        .beyond-card.accent-purple .graph-dot { background-color: var(--accent-secondary); }
        .beyond-card.accent-cyan .graph-dot { background-color: var(--accent-highlight); }

        .dot-1 {
          left: 15px;
          bottom: 8px;
        }

        .dot-2 {
          left: 55px;
          bottom: 12px;
        }
      `}</style>
    </section>
  );
};

export default BeyondCode;
