import React from 'react';
import { identityStripItems } from '../data/portfolioData';

const IdentityStrip = () => {
  // Duplicate items to ensure smooth infinite wrap around
  const items = [...identityStripItems, ...identityStripItems, ...identityStripItems];

  return (
    <div className="identity-strip-wrapper">
      <div className="identity-strip-track">
        {items.map((item, idx) => (
          <div key={idx} className="identity-strip-item">
            <span className="strip-dot">✦</span>
            <span className="strip-text mono">{item}</span>
          </div>
        ))}
      </div>

      <style>{`
        .identity-strip-wrapper {
          width: 100%;
          background-color: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          border-bottom: 1px solid var(--border-color);
          overflow: hidden;
          padding: 1.25rem 0;
          display: flex;
          position: relative;
          z-index: 10;
        }

        .identity-strip-track {
          display: flex;
          align-items: center;
          gap: 3rem;
          white-space: nowrap;
          animation: loopTicker 25s linear infinite;
        }

        .identity-strip-wrapper:hover .identity-strip-track {
          animation-play-state: paused;
        }

        .identity-strip-item {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .strip-dot {
          color: var(--accent-highlight);
          font-size: 0.85rem;
          opacity: 0.8;
        }

        .strip-text {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-secondary);
          letter-spacing: 0.15em;
        }

        @keyframes loopTicker {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.33%);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .identity-strip-track {
            animation: none !important;
            flex-wrap: wrap;
            justify-content: center;
            gap: 1.5rem;
            white-space: normal;
          }
          .identity-strip-wrapper {
            padding: 1rem;
          }
        }
      `}</style>
    </div>
  );
};

export default IdentityStrip;
