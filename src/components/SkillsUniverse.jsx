import React, { useState, useEffect } from 'react';
import { skillsUniverse } from '../data/portfolioData';
import { Cpu, Layout, Server, Database, Brain, Wrench } from 'lucide-react';

const SkillsUniverse = () => {
  const [activeCluster, setActiveCluster] = useState(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 992);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const getCategoryIcon = (id) => {
    switch (id) {
      case 'programming': return <Cpu size={18} />;
      case 'frontend': return <Layout size={18} />;
      case 'backend': return <Server size={18} />;
      case 'database': return <Database size={18} />;
      case 'ai_automation': return <Brain size={18} />;
      case 'tools': return <Wrench size={18} />;
      default: return null;
    }
  };

  // Generate mathematical node points for SVG
  const center = { x: 450, y: 300 };
  const categoriesCount = skillsUniverse.categories.length;
  
  const nodes = skillsUniverse.categories.map((cat, idx) => {
    const angle = (idx * 2 * Math.PI) / categoriesCount - Math.PI / 6;
    const distanceX = 220; // Elliptical distribution for wide screens
    const distanceY = 160;
    const cx = center.x + distanceX * Math.cos(angle);
    const cy = center.y + distanceY * Math.sin(angle);

    const skillsCount = cat.skills.length;
    const skillNodes = cat.skills.map((skill, sIdx) => {
      // Distribute skills in a sub-circle around their category node, oriented outwards
      const skillAngle = (sIdx * 2 * Math.PI) / skillsCount + angle;
      const skillDistance = 75;
      return {
        name: skill,
        x: cx + skillDistance * Math.cos(skillAngle),
        y: cy + skillDistance * Math.sin(skillAngle)
      };
    });

    return {
      ...cat,
      x: cx,
      y: cy,
      skills: skillNodes,
      angle
    };
  });

  return (
    <section id="skills" className="skills-section">
      <div className="glow-blur" style={{ bottom: '10%', right: '10%', background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)' }} />

      <div className="section">
        <div className="section-meta">02 // SKILLS</div>
        <h2 className="section-title">
          THE TECHNOLOGIES<br />
          <span className="text-gradient">SHAPING MY JOURNEY.</span>
        </h2>

        {isMobile ? (
          /* Mobile: Clean categorized cards */
          <div className="skills-mobile-grid">
            {skillsUniverse.categories.map((cat) => (
              <div key={cat.id} className="skills-mobile-card glass-card">
                <div className="skills-mobile-header">
                  <span className="skills-mobile-icon">{getCategoryIcon(cat.id)}</span>
                  <h3 className="skills-mobile-title">{cat.name}</h3>
                </div>
                <p className="skills-mobile-desc">{cat.description}</p>
                <div className="skills-mobile-tags">
                  {cat.skills.map((skill, sIdx) => (
                    <span key={sIdx} className="skill-tag mono">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Desktop: Connected Node SVG Universe */
          <div className="skills-universe-desktop">
            <div className="skills-universe-svg-container">
              <svg className="skills-svg" viewBox="0 0 900 600">
                <defs>
                  <radialGradient id="centerGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                  </radialGradient>
                  <radialGradient id="clusterGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Outer orbital rings */}
                <ellipse cx={center.x} cy={center.y} rx="220" ry="160" className="orbital-path" />
                
                {/* Central Node Glow */}
                <circle cx={center.x} cy={center.y} r="60" fill="url(#centerGlow)" />

                {/* Central Connections to Category Nodes */}
                {nodes.map((node) => {
                  const isActive = activeCluster === node.id;
                  return (
                    <line
                      key={`center-line-${node.id}`}
                      x1={center.x}
                      y1={center.y}
                      x2={node.x}
                      y2={node.y}
                      className={`svg-line line-center ${isActive ? 'active' : ''}`}
                    />
                  );
                })}

                {/* Category Connections to Skills */}
                {nodes.map((node) => {
                  const isClusterActive = activeCluster === node.id;
                  return node.skills.map((skill, sIdx) => {
                    const isSkillActive = activeSkill === skill.name;
                    return (
                      <line
                        key={`skill-line-${node.id}-${sIdx}`}
                        x1={node.x}
                        y1={node.y}
                        x2={skill.x}
                        y2={skill.y}
                        className={`svg-line line-skill ${
                          isSkillActive ? 'skill-active' : isClusterActive ? 'cluster-active' : ''
                        }`}
                      />
                    );
                  });
                })}

                {/* Render Skill Nodes */}
                {nodes.map((node) => {
                  const isClusterActive = activeCluster === node.id;
                  return node.skills.map((skill, sIdx) => {
                    const isSkillActive = activeSkill === skill.name;
                    return (
                      <g 
                        key={`skill-node-${node.id}-${sIdx}`}
                        className={`g-skill-node ${isSkillActive ? 'active' : ''}`}
                        onMouseEnter={() => {
                          setActiveCluster(node.id);
                          setActiveSkill(skill.name);
                        }}
                        onMouseLeave={() => {
                          setActiveCluster(null);
                          setActiveSkill(null);
                        }}
                      >
                        <circle
                          cx={skill.x}
                          cy={skill.y}
                          r="5"
                          className="skill-circle"
                        />
                        <text
                          x={skill.x}
                          y={skill.y - 12}
                          className="skill-text mono"
                        >
                          {skill.name}
                        </text>
                      </g>
                    );
                  });
                })}

                {/* Render Category Nodes */}
                {nodes.map((node) => {
                  const isActive = activeCluster === node.id;
                  return (
                    <g
                      key={`cat-node-${node.id}`}
                      className={`g-cat-node ${isActive ? 'active' : ''}`}
                      onMouseEnter={() => setActiveCluster(node.id)}
                      onMouseLeave={() => setActiveCluster(null)}
                    >
                      {isActive && <circle cx={node.x} cy={node.y} r="35" fill="url(#clusterGlow)" />}
                      <circle cx={node.x} cy={node.y} r="18" className="cat-circle" />
                      <g transform={`translate(${node.x - 9}, ${node.y - 9})`} className="cat-icon-svg">
                        {getCategoryIcon(node.id)}
                      </g>
                      <text
                        x={node.x}
                        y={node.y + 35}
                        className="cat-text mono"
                      >
                        {node.name}
                      </text>
                    </g>
                  );
                })}

                {/* Center Node */}
                <g className="g-center-node">
                  <circle cx={center.x} cy={center.y} r="25" className="center-circle" />
                  <text x={center.x} y={center.y + 4} className="center-text mono">DEV</text>
                </g>
              </svg>
            </div>

            {/* Sidebar detailing active cluster/technology */}
            <div className="skills-detail-sidebar glass-card">
              {activeCluster ? (
                (() => {
                  const activeNode = nodes.find(n => n.id === activeCluster);
                  return (
                    <div className="skills-detail-content">
                      <div className="detail-header-row">
                        <span className="detail-icon">{getCategoryIcon(activeNode.id)}</span>
                        <h4 className="detail-title">{activeNode.name}</h4>
                      </div>
                      <p className="detail-desc">{activeNode.description}</p>
                      
                      <div className="detail-items-list">
                        <span className="detail-list-label mono">INCLUDED SKILLS:</span>
                        <div className="detail-tags-wrapper">
                          {activeNode.skills.map((s, idx) => (
                            <span 
                              key={idx} 
                              className={`detail-tag mono ${activeSkill === s.name ? 'highlight' : ''}`}
                            >
                              {s.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : (
                <div className="skills-detail-empty">
                  <Cpu size={24} className="detail-empty-icon" />
                  <h4 className="detail-title mono">TECHNOLOGY CLUSTERS</h4>
                  <p className="detail-desc">
                    Hover over any orbital category node or technology skill inside the universe graph to focus its cluster.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <style>{`
        .skills-section {
          position: relative;
          background-color: var(--bg-secondary);
          overflow: hidden;
          border-bottom: 1px solid var(--border-color);
        }

        /* Mobile categorized cards grid */
        .skills-mobile-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.5rem;
        }

        .skills-mobile-card {
          padding: 1.75rem;
        }

        .skills-mobile-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .skills-mobile-icon {
          color: var(--accent-primary);
          display: flex;
          align-items: center;
        }

        .skills-mobile-title {
          font-size: 1.1rem;
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        .skills-mobile-desc {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.4;
        }

        .skills-mobile-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .skill-tag {
          font-size: 0.75rem;
          color: var(--text-primary);
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
        }

        /* Desktop Connected SVG Universe */
        .skills-universe-desktop {
          display: grid;
          grid-template-columns: 1.3fr 0.7fr;
          gap: 2rem;
          align-items: center;
        }

        .skills-universe-svg-container {
          background-color: rgba(5, 7, 13, 0.4);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          overflow: hidden;
          position: relative;
        }

        .skills-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        .orbital-path {
          fill: none;
          stroke: rgba(255, 255, 255, 0.02);
          stroke-width: 1.5;
          stroke-dasharray: 4 8;
        }

        /* SVG Lines */
        .svg-line {
          stroke-linecap: round;
          transition: stroke 0.3s ease, stroke-width 0.3s ease, stroke-opacity 0.3s ease;
        }

        .line-center {
          stroke: var(--accent-primary);
          stroke-opacity: 0.1;
          stroke-width: 1.5;
        }

        .line-center.active {
          stroke-opacity: 0.4;
          stroke-width: 2;
          stroke: var(--accent-highlight);
        }

        .line-skill {
          stroke: var(--accent-secondary);
          stroke-opacity: 0.08;
          stroke-width: 1;
        }

        .line-skill.cluster-active {
          stroke-opacity: 0.3;
          stroke-width: 1.5;
        }

        .line-skill.skill-active {
          stroke-opacity: 0.7;
          stroke-width: 2.5;
          stroke: var(--accent-highlight);
        }

        /* Nodes groups */
        .g-center-node {
          pointer-events: none;
        }

        .center-circle {
          fill: var(--bg-primary);
          stroke: var(--accent-primary);
          stroke-width: 2;
        }

        .center-text {
          text-anchor: middle;
          font-size: 10px;
          fill: var(--text-primary);
          font-weight: 700;
          letter-spacing: 0.05em;
        }

        /* Category Nodes */
        .g-cat-node {
          cursor: pointer;
        }

        .cat-circle {
          fill: var(--bg-secondary);
          stroke: var(--accent-secondary);
          stroke-width: 2;
          transition: stroke 0.3s ease, fill 0.3s ease, r 0.3s ease;
        }

        .cat-icon-svg {
          color: var(--accent-secondary);
          opacity: 0.8;
          transition: transform 0.3s ease, color 0.3s ease;
        }

        .g-cat-node.active .cat-circle {
          stroke: var(--accent-highlight);
          fill: var(--bg-primary);
        }

        .g-cat-node.active .cat-icon-svg {
          color: var(--accent-highlight);
          transform: translate(${center.x - 9}, ${center.y - 9}) scale(1.1);
        }

        .cat-text {
          text-anchor: middle;
          font-size: 11px;
          fill: var(--text-secondary);
          font-weight: 600;
          letter-spacing: 0.08em;
          transition: fill 0.3s ease;
        }

        .g-cat-node.active .cat-text {
          fill: var(--text-primary);
        }

        /* Skill Nodes */
        .g-skill-node {
          cursor: pointer;
        }

        .skill-circle {
          fill: var(--bg-primary);
          stroke: var(--text-muted);
          stroke-width: 1.5;
          transition: r 0.2s ease, fill 0.2s ease, stroke 0.2s ease;
        }

        .g-skill-node:hover .skill-circle {
          r: 7;
          fill: var(--accent-highlight);
          stroke: var(--accent-highlight);
        }

        .skill-text {
          text-anchor: middle;
          font-size: 9px;
          fill: var(--text-muted);
          opacity: 0.7;
          transition: fill 0.2s ease, opacity 0.2s ease, font-size 0.2s ease;
          pointer-events: none;
        }

        .g-skill-node:hover .skill-text, .g-skill-node.active .skill-text {
          fill: var(--text-primary);
          opacity: 1;
          font-size: 10px;
        }

        /* Detail Sidebar Panel */
        .skills-detail-sidebar {
          padding: 2.25rem;
          min-height: 280px;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .skills-detail-empty {
          text-align: center;
          color: var(--text-muted);
        }

        .detail-empty-icon {
          color: rgba(255, 255, 255, 0.05);
          margin-bottom: 1rem;
        }

        .skills-detail-content {
          animation: fadeIn 0.4s ease-out;
        }

        .detail-header-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;
          color: var(--accent-primary);
        }

        .detail-icon {
          display: flex;
          align-items: center;
        }

        .detail-title {
          font-size: 1.25rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-primary);
        }

        .detail-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.75rem;
        }

        .detail-items-list {
          border-top: 1px solid var(--border-color);
          padding-top: 1.5rem;
        }

        .detail-list-label {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
          display: block;
        }

        .detail-tags-wrapper {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .detail-tag {
          font-size: 0.8rem;
          color: var(--text-secondary);
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 0.35rem 0.75rem;
          border-radius: 4px;
          transition: all 0.2s ease;
        }

        .detail-tag.highlight {
          color: #000;
          font-weight: 700;
          background-color: var(--accent-highlight);
          border-color: var(--accent-highlight);
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.4);
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
};

export default SkillsUniverse;
