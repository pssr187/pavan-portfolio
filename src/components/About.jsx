import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Award, BrainCircuit, GraduationCap } from 'lucide-react';
import { traits, education } from '../data/portfolioData';

const About = () => {
  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty('--mouse-x', `${x}px`);
    card.style.setProperty('--mouse-y', `${y}px`);
  };

  const getTraitIcon = (id) => {
    switch (id) {
      case '01': return <BookOpen size={24} className="trait-icon" />;
      case '02': return <Award size={24} className="trait-icon" />;
      case '03': return <BrainCircuit size={24} className="trait-icon" />;
      default: return null;
    }
  };

  return (
    <section id="about" className="about-section">
      <div className="glow-blur" style={{ top: '20%', left: '10%' }} />

      <div className="section">
        <div className="section-meta">01 // ABOUT</div>
        <h2 className="section-title">
          CURIOUS ABOUT HOW<br />
          <span className="text-gradient">SOFTWARE BECOMES INTELLIGENT.</span>
        </h2>

        {/* Narrative columns */}
        <div className="about-narrative">
          <div className="narrative-col">
            <p>
              I am a B.Tech Computer Science and Engineering student with a strong interest in software development, 
              artificial intelligence, and modern web technologies.
            </p>
            <p>
              I enjoy understanding how applications work, debugging problems, and transforming ideas into 
              functional digital experiences.
            </p>
          </div>
          <div className="narrative-col">
            <p>
              My development journey includes frontend technologies like HTML, CSS, JavaScript, and React, backend 
              development with Node.js and Express.js, database concepts using SQL and SQLite, and programming in Python and C++.
            </p>
            <p>
              I am also exploring artificial intelligence, machine learning, Google Colab, and workflow automation using n8n. 
              As a fresher, my focus is simple: learn deeply, build consistently, and improve with every project.
            </p>
          </div>
        </div>

        {/* Interactive traits card grid */}
        <div className="traits-grid">
          {traits.map((trait) => (
            <div 
              key={trait.id} 
              className="trait-card glass-card"
              onMouseMove={handleMouseMove}
            >
              <div className="trait-glow" />
              <div className="trait-card-content">
                <div className="trait-header">
                  <span className="trait-number mono">{trait.id}</span>
                  {getTraitIcon(trait.id)}
                </div>
                <h3 className="trait-title">{trait.title}</h3>
                <p className="trait-desc">{trait.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Education Timeline */}
        <div className="education-timeline-wrapper">
          <h3 className="edu-title mono">ACADEMIC FOUNDATION</h3>
          <div className="timeline-container">
            <div className="timeline-line">
              <span className="timeline-progress"></span>
            </div>
            
            <div className="timeline-node">
              <div className="timeline-marker">
                <GraduationCap size={16} />
              </div>
              <div className="timeline-content glass-card">
                <div className="timeline-header">
                  <span className="timeline-year mono">{education.year}</span>
                  <span className="timeline-badge mono">{education.graduation}</span>
                </div>
                <h4 className="timeline-degree">{education.degree}</h4>
                <div className="timeline-inst">{education.institution}</div>
                <p className="timeline-desc">{education.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .about-section {
          position: relative;
          background-color: var(--bg-primary);
          overflow: hidden;
          border-bottom: 1px solid var(--border-color);
        }

        .about-narrative {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 3rem;
          margin-bottom: 4.5rem;
        }

        @media (max-width: 768px) {
          .about-narrative {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .narrative-col p {
          margin-bottom: 1.5rem;
        }

        .narrative-col p:last-child {
          margin-bottom: 0;
        }

        /* Traits Cards styling with cursor-tracking glow border */
        .traits-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-bottom: 6rem;
        }

        @media (max-width: 900px) {
          .traits-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .trait-card {
          padding: 2.25rem;
          position: relative;
          z-index: 1;
        }

        .trait-glow {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 0;
          opacity: 0;
          transition: opacity 0.3s ease;
          background: radial-gradient(
            300px circle at var(--mouse-x, 0px) var(--mouse-y, 0px),
            rgba(56, 189, 248, 0.08),
            transparent 80%
          );
        }

        .trait-card:hover .trait-glow {
          opacity: 1;
        }

        .trait-card-content {
          position: relative;
          z-index: 2;
        }

        .trait-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2rem;
        }

        .trait-number {
          font-size: 0.875rem;
          color: var(--accent-secondary);
          opacity: 0.8;
          font-weight: 700;
        }

        .trait-icon {
          color: var(--accent-primary);
        }

        .trait-title {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          text-transform: uppercase;
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .trait-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
        }

        /* Education timeline */
        .education-timeline-wrapper {
          max-width: 800px;
          margin: 0 auto;
        }

        .edu-title {
          font-size: 0.85rem;
          letter-spacing: 0.15em;
          color: var(--text-muted);
          margin-bottom: 2.5rem;
          text-align: center;
        }

        .timeline-container {
          position: relative;
          padding-left: 3rem;
        }

        .timeline-line {
          position: absolute;
          left: 11px;
          top: 0;
          bottom: 0;
          width: 2px;
          background-color: rgba(255, 255, 255, 0.06);
        }

        .timeline-progress {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: linear-gradient(to bottom, var(--accent-primary), var(--accent-secondary));
          transform-origin: top;
          transform: scaleY(0.7); /* Subtle representation of study progress */
        }

        .timeline-node {
          position: relative;
          margin-bottom: 2rem;
        }

        .timeline-marker {
          position: absolute;
          left: -3rem;
          top: 1.5rem;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          background-color: var(--bg-primary);
          border: 2px solid var(--accent-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-primary);
          z-index: 2;
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.2);
        }

        .timeline-content {
          padding: 2rem;
        }

        .timeline-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .timeline-year {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--accent-primary);
        }

        .timeline-badge {
          font-size: 0.75rem;
          color: var(--text-muted);
          background-color: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
        }

        .timeline-degree {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .timeline-inst {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          font-weight: 500;
        }

        .timeline-desc {
          font-size: 0.95rem;
          line-height: 1.5;
        }

        @media (max-width: 600px) {
          .timeline-header {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
};

export default About;
