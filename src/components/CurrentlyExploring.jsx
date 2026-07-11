import React, { useState, useEffect, useRef } from 'react';
import { currentlyExploring } from '../data/portfolioData';

const CurrentlyExploring = () => {
  const [hoveredTopic, setHoveredTopic] = useState(null);
  const [isMobileOrReduced, setIsMobileOrReduced] = useState(false);
  const containerRef = useRef(null);
  
  // High-performance mutable state for particle positions, mapped in percentages
  const particlesRef = useRef(
    currentlyExploring.map((item, idx) => {
      // Seed initial positions spread across columns
      const cols = 4;
      const rows = 2;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      
      return {
        ...item,
        x: 10 + col * 22 + Math.random() * 5,
        y: 15 + row * 35 + Math.random() * 5,
        vx: (Math.random() - 0.5) * 0.05,
        vy: (Math.random() - 0.5) * 0.05,
        width: 140, // Estimated width
        height: 40, // Estimated height
      };
    })
  );

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mobileScreen = window.innerWidth < 992;
    setIsMobileOrReduced(reducedMotion || mobileScreen);

    if (reducedMotion || mobileScreen) return;

    let animationFrameId;
    const container = containerRef.current;
    if (!container) return;

    const animate = () => {
      const items = container.querySelectorAll('.floating-topic-node');
      
      particlesRef.current.forEach((p, idx) => {
        const el = items[idx];
        if (!el) return;

        // Skip movement if this node is hovered
        if (hoveredTopic === p.topic) return;

        // Update coordinates
        p.x += p.vx;
        p.y += p.vy;

        // Bouncing logic based on container margins
        if (p.x < 5 || p.x > 80) p.vx = -p.vx;
        if (p.y < 5 || p.y > 80) p.vy = -p.vy;

        // Apply direct style transforms to bypass React re-renders
        el.style.left = `${p.x}%`;
        el.style.top = `${p.y}%`;
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [hoveredTopic]);

  return (
    <section className="exploring-section">
      <div className="bg-grid-overlay" />
      
      <div className="section">
        <div className="exploring-meta mono">
          <span className="system-indicator"></span>
          SYSTEM STATUS — LEARNING
        </div>
        
        <h2 className="section-title">
          CURRENTLY<br />
          <span className="text-gradient">EXPLORING.</span>
        </h2>

        {isMobileOrReduced ? (
          /* Mobile or Reduced Motion: Clean static wrapper layout */
          <div className="exploring-static-layout">
            <div className="exploring-static-grid">
              {currentlyExploring.map((node, idx) => (
                <div key={idx} className="static-topic-card glass-card">
                  <span className="topic-card-indicator">✦</span>
                  <h4 className="static-topic-title mono">{node.topic}</h4>
                  <p className="static-topic-desc">{node.description}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* Desktop: Dynamic Floating interactive zone */
          <div className="exploring-floating-zone" ref={containerRef}>
            {currentlyExploring.map((node, idx) => {
              const p = particlesRef.current[idx];
              const isHovered = hoveredTopic === node.topic;
              
              return (
                <div
                  key={idx}
                  className={`floating-topic-node mono ${isHovered ? 'hovered' : ''}`}
                  style={{
                    left: `${p.x}%`,
                    top: `${p.y}%`,
                  }}
                  onMouseEnter={() => setHoveredTopic(node.topic)}
                  onMouseLeave={() => setHoveredTopic(null)}
                >
                  <span className="node-icon-dot">✦</span>
                  {node.topic}
                  
                  {isHovered && (
                    <div className="node-tooltip-card">
                      <p className="tooltip-text">{node.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        <div className="exploring-footer-statement-wrapper">
          <p className="exploring-statement">
            "My goal is not just to learn technologies, but to understand how they can work together to build practical and intelligent software solutions."
          </p>
        </div>
      </div>

      <style>{`
        .exploring-section {
          position: relative;
          background: linear-gradient(to bottom, #05070D 0%, #030407 100%);
          border-bottom: 1px solid var(--border-color);
          overflow: hidden;
          padding: 8rem 0;
        }

        .exploring-meta {
          font-family: var(--font-mono);
          color: var(--accent-highlight);
          font-size: 0.85rem;
          font-weight: 500;
          letter-spacing: 0.1em;
          margin-bottom: 1.5rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .system-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background-color: var(--accent-highlight);
          display: inline-block;
          box-shadow: 0 0 8px var(--accent-highlight);
          animation: corePulse 1.5s infinite alternate;
        }

        /* Mobile / Static layout */
        .exploring-static-layout {
          margin-top: 3rem;
        }

        .exploring-static-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
          gap: 1.25rem;
        }

        .static-topic-card {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.5rem;
        }

        .topic-card-indicator {
          color: var(--accent-highlight);
          font-size: 0.8rem;
        }

        .static-topic-title {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          letter-spacing: 0.05em;
        }

        .static-topic-desc {
          font-size: 0.85rem;
          color: var(--text-secondary);
          line-height: 1.4;
        }

        /* Desktop Floating Canvas Zone */
        .exploring-floating-zone {
          position: relative;
          height: 380px;
          border: 1px solid rgba(255, 255, 255, 0.03);
          background-color: rgba(0, 0, 0, 0.2);
          border-radius: 12px;
          margin-top: 3rem;
          overflow: visible;
        }

        .floating-topic-node {
          position: absolute;
          padding: 0.75rem 1.25rem;
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          color: var(--text-secondary);
          border-radius: 30px;
          font-size: 0.8rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: border-color 0.3s ease, color 0.3s ease, background-color 0.3s ease, box-shadow 0.3s ease, z-index 0.1s;
          user-select: none;
          z-index: 5;
        }

        .floating-topic-node:hover {
          color: var(--text-primary);
          border-color: var(--accent-highlight);
          background-color: var(--bg-primary);
          box-shadow: 0 5px 20px rgba(34, 211, 238, 0.15);
          z-index: 100;
        }

        .node-icon-dot {
          color: var(--accent-primary);
          font-size: 0.75rem;
        }

        .floating-topic-node:hover .node-icon-dot {
          color: var(--accent-highlight);
        }

        /* Hover Tooltip Box */
        .node-tooltip-card {
          position: absolute;
          bottom: 125%;
          left: 50%;
          transform: translateX(-50%);
          width: 220px;
          padding: 1rem;
          background-color: var(--bg-primary);
          border: 1px solid var(--accent-highlight);
          border-radius: 8px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.5);
          pointer-events: none;
          z-index: 1000;
          animation: tooltipReveal 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .node-tooltip-card::after {
          content: '';
          position: absolute;
          top: 100%;
          left: 50%;
          transform: translateX(-50%);
          border-width: 6px;
          border-style: solid;
          border-color: var(--accent-highlight) transparent transparent transparent;
        }

        .tooltip-text {
          font-family: var(--font-body);
          font-size: 0.8rem;
          color: var(--text-secondary);
          line-height: 1.4;
          text-transform: none;
          letter-spacing: 0;
        }

        /* Explanatory footer */
        .exploring-footer-statement-wrapper {
          display: flex;
          justify-content: center;
          margin-top: 4.5rem;
          text-align: center;
        }

        .exploring-statement {
          max-width: 650px;
          font-size: clamp(1.05rem, 2vw, 1.25rem);
          color: var(--text-secondary);
          font-style: italic;
          line-height: 1.6;
        }

        @keyframes tooltipReveal {
          from { opacity: 0; transform: translate(-50%, 8px); }
          to { opacity: 1; transform: translate(-50%, 0); }
        }

        @keyframes corePulse {
          0% { transform: scale(0.9); opacity: 0.5; }
          100% { transform: scale(1.1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default CurrentlyExploring;
