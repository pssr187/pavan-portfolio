import React, { useState, useRef } from 'react';
import { projects } from '../data/portfolioData';
import ProjectDetailModal from './ProjectDetailModal';
import { Terminal, ExternalLink, AppWindow, ListFilter } from 'lucide-react';

const ProjectExperience = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const triggerRefs = useRef({});

  const openModal = (project) => {
    setSelectedProject(project);
  };

  const closeModal = () => {
    setSelectedProject(null);
  };

  // Custom visuals for each project ID
  const renderProjectVisual = (id) => {
    switch (id) {
      case '01':
        return (
          <div className="project-visual-container browser-visual">
            <div className="browser-header">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
              <span className="browser-url-bar mono">murthyschool.edu</span>
            </div>
            <div className="browser-body">
              <div className="browser-hero">
                <span className="school-logo">🏫</span>
                <div className="browser-hero-text">
                  <div className="line-long"></div>
                  <div className="line-short"></div>
                </div>
              </div>
              <div className="browser-grid-mock">
                <div className="grid-card-mock"><div className="circle-mock"></div><div className="line-mock"></div></div>
                <div className="grid-card-mock"><div className="circle-mock"></div><div className="line-mock"></div></div>
                <div className="grid-card-mock"><div className="circle-mock"></div><div className="line-mock"></div></div>
              </div>
            </div>
          </div>
        );
      
      case '02':
        return (
          <div className="project-visual-container react-visual-stack">
            <div className="react-window react-win-3">
              <div className="win-title mono">GoogleSuggestions.jsx</div>
              <div className="win-content">
                <div className="win-search-mock">
                  <span>Google Suggest</span>
                  <div className="search-bar-mock"></div>
                </div>
              </div>
            </div>
            <div className="react-window react-win-2">
              <div className="win-title mono">Speedometer.jsx</div>
              <div className="win-content">
                <div className="speedometer-arc-mock">
                  <span className="speed-needle"></span>
                </div>
              </div>
            </div>
            <div className="react-window react-win-1">
              <div className="win-title mono">CourseCatalog.jsx</div>
              <div className="win-content">
                <div className="catalog-grid-mock">
                  <div className="cat-item active"></div>
                  <div className="cat-item"></div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case '03':
        return (
          <div className="project-visual-container api-visual">
            <div className="api-terminal-header">
              <Terminal size={14} className="terminal-icon-svg" />
              <span className="mono">REST_API_TESTER</span>
            </div>
            <div className="api-terminal-body mono">
              <div className="api-request">
                <span className="req-method">GET</span>
                <span className="req-path">/api/projects/03</span>
              </div>
              <div className="api-response-header">
                <span className="res-status">200 OK</span>
                <span className="res-time">12ms</span>
              </div>
              <div className="api-response-body">
                {`{
  "status": "success",
  "data": {
    "title": "REST API Development",
    "engine": "Express.js",
    "db": "SQLite3"
  }
}`}
              </div>
            </div>
          </div>
        );

      case '04':
        return (
          <div className="project-visual-container algo-visual">
            <div className="array-header mono">SLIDING WINDOW ARRAY</div>
            <div className="array-visual-grid">
              <div className="array-box index-0">1</div>
              <div className="array-box index-1 window-active">3</div>
              <div className="array-box index-2 window-active">5</div>
              <div className="array-box index-3 window-active">8</div>
              <div className="array-box index-4">12</div>
              <div className="array-box index-5">18</div>
            </div>
            <div className="array-pointers-row mono">
              <div className="pointer pointer-left">L</div>
              <div className="pointer pointer-right">R</div>
            </div>
            <div className="algo-equation mono">SUM = 16 | TARGET = 20</div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="projects" className="projects-section">
      <div className="bg-grid-overlay" />
      <div className="glow-blur" style={{ top: '40%', right: '5%', background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)' }} />

      <div className="section">
        <div className="section-meta">03 // PROJECTS</div>
        <h2 className="section-title">
          LEARNING BECOMES REAL<br />
          <span className="text-gradient">WHEN I BUILD.</span>
        </h2>

        <div className="projects-list-container">
          {projects.map((project, index) => {
            const isEven = index % 2 === 0;
            return (
              <div 
                key={project.id} 
                className={`project-card-wrapper ${isEven ? 'layout-normal' : 'layout-reverse'}`}
              >
                {/* Visual Representation Graphic */}
                <div className="project-graphic-column">
                  {renderProjectVisual(project.id)}
                </div>

                {/* Text Content Column */}
                <div className="project-content-column">
                  <span className="project-number-bg mono">{project.number}</span>
                  
                  <div className="project-header-meta">
                    <span className="project-category-tag mono">{project.category}</span>
                  </div>

                  <h3 className="project-card-title">{project.title}</h3>
                  <h4 className="project-card-subtitle mono">{project.subtitle}</h4>
                  
                  <p className="project-card-desc">{project.description}</p>

                  <div className="project-tags">
                    {project.tech.map((t, idx) => (
                      <span key={idx} className="project-tag mono">{t}</span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <button
                      ref={(el) => (triggerRefs.current[project.id] = el)}
                      onClick={() => openModal(project)}
                      className="btn btn-secondary"
                      data-cursor="project"
                    >
                      VIEW DETAILS
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project details overlay modal */}
      {selectedProject && (
        <ProjectDetailModal
          project={selectedProject}
          onClose={closeModal}
          triggerRef={{ current: triggerRefs.current[selectedProject.id] }}
        />
      )}

      <style>{`
        .projects-section {
          position: relative;
          background-color: var(--bg-primary);
          overflow: hidden;
          border-bottom: 1px solid var(--border-color);
        }

        .projects-list-container {
          display: flex;
          flex-direction: column;
          gap: 7rem;
          margin-top: 4.5rem;
        }

        @media (max-width: 992px) {
          .projects-list-container {
            gap: 4.5rem;
          }
        }

        .project-card-wrapper {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 4rem;
          align-items: center;
        }

        .project-card-wrapper.layout-reverse {
          grid-template-columns: 0.9fr 1.1fr;
        }

        @media (max-width: 992px) {
          .project-card-wrapper, .project-card-wrapper.layout-reverse {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
        }

        /* Graphic columns styling */
        .project-graphic-column {
          width: 100%;
          display: flex;
          justify-content: center;
        }

        .project-visual-container {
          width: 100%;
          max-width: 460px;
          height: 280px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: 12px;
          overflow: hidden;
          position: relative;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
          transition: border-color 0.4s ease, box-shadow 0.4s ease;
        }

        .project-card-wrapper:hover .project-visual-container {
          border-color: rgba(56, 189, 248, 0.25);
          box-shadow: 0 15px 40px rgba(56, 189, 248, 0.05);
        }

        /* Project 1: Browser mockup design */
        .browser-visual {
          display: flex;
          flex-direction: column;
          background-color: #0b0f19;
        }

        .browser-header {
          height: 32px;
          background-color: #05070d;
          display: flex;
          align-items: center;
          padding: 0 1rem;
          gap: 0.35rem;
          border-bottom: 1px solid var(--border-color);
        }

        .dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }

        .dot-red { background-color: #ef4444; }
        .dot-yellow { background-color: #eab308; }
        .dot-green { background-color: #22c55e; }

        .browser-url-bar {
          margin-left: auto;
          margin-right: auto;
          font-size: 0.65rem;
          color: var(--text-muted);
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 0.15rem 2rem;
          border-radius: 4px;
        }

        .browser-body {
          flex: 1;
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .browser-hero {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 1rem;
          border-radius: 6px;
        }

        .school-logo {
          font-size: 1.5rem;
        }

        .browser-hero-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .line-long {
          height: 6px;
          width: 80%;
          background-color: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
        }

        .line-short {
          height: 6px;
          width: 40%;
          background-color: rgba(255, 255, 255, 0.05);
          border-radius: 3px;
        }

        .browser-grid-mock {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
        }

        .grid-card-mock {
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.04);
          padding: 0.75rem;
          border-radius: 4px;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .circle-mock {
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background-color: rgba(56, 189, 248, 0.1);
        }

        .line-mock {
          height: 4px;
          width: 80%;
          background-color: rgba(255, 255, 255, 0.05);
        }

        /* Project 2: React Component Stack */
        .react-visual-stack {
          background-color: #05070d;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .react-window {
          position: absolute;
          width: 200px;
          height: 140px;
          background-color: #0b0f19;
          border: 1px solid var(--border-color);
          border-radius: 8px;
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
          overflow: hidden;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.4s ease;
        }

        .win-title {
          height: 24px;
          background-color: rgba(0, 0, 0, 0.3);
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          padding: 0 0.75rem;
          font-size: 0.55rem;
          color: var(--text-muted);
        }

        .win-content {
          flex: 1;
          padding: 0.75rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .react-win-3 {
          transform: translate3d(-35px, 20px, 0) scale(0.95);
          z-index: 1;
        }

        .react-win-2 {
          transform: translate3d(35px, -20px, 0) scale(0.95);
          z-index: 2;
        }

        .react-win-1 {
          transform: translate3d(0, 0, 0) scale(1);
          z-index: 3;
          border-color: rgba(56, 189, 248, 0.2);
        }

        /* Hover separate effect */
        .project-card-wrapper:hover .react-win-3 {
          transform: translate3d(-65px, 35px, 0) scale(0.92);
        }

        .project-card-wrapper:hover .react-win-2 {
          transform: translate3d(65px, -35px, 0) scale(0.92);
        }

        .project-card-wrapper:hover .react-win-1 {
          transform: translate3d(0, 0, 0) scale(1.05);
          border-color: var(--accent-primary);
        }

        /* Mini-app details in window Content mockups */
        .win-search-mock {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.4rem;
        }

        .win-search-mock span {
          font-size: 0.6rem;
          color: var(--text-muted);
        }

        .search-bar-mock {
          height: 12px;
          width: 80%;
          border: 1px solid var(--border-color);
          border-radius: 4px;
          background: rgba(255, 255, 255, 0.01);
        }

        .speedometer-arc-mock {
          width: 50px;
          height: 25px;
          border: 3px solid rgba(255, 255, 255, 0.05);
          border-bottom: none;
          border-top-left-radius: 25px;
          border-top-right-radius: 25px;
          position: relative;
        }

        .speed-needle {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 2px;
          height: 20px;
          background-color: var(--accent-primary);
          transform-origin: bottom center;
          transform: rotate(45deg);
        }

        .catalog-grid-mock {
          display: flex;
          gap: 0.5rem;
          width: 100%;
          justify-content: center;
        }

        .cat-item {
          width: 40px;
          height: 40px;
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          border-radius: 4px;
        }

        .cat-item.active {
          border-color: var(--accent-primary);
          background-color: rgba(56, 189, 248, 0.03);
        }

        /* Project 3: API Tester terminal visual */
        .api-visual {
          background-color: #05070d;
          display: flex;
          flex-direction: column;
        }

        .api-terminal-header {
          height: 30px;
          background-color: #0a0e17;
          border-bottom: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          padding: 0 1rem;
          gap: 0.5rem;
        }

        .terminal-icon-svg {
          color: var(--accent-secondary);
        }

        .api-terminal-header span {
          font-size: 0.65rem;
          color: var(--text-muted);
          font-weight: 500;
          letter-spacing: 0.05em;
        }

        .api-terminal-body {
          flex: 1;
          padding: 1.25rem;
          font-size: 0.75rem;
          color: #929ebd;
          line-height: 1.45;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .api-request {
          display: flex;
          gap: 0.5rem;
          align-items: center;
        }

        .req-method {
          background-color: rgba(56, 189, 248, 0.1);
          color: var(--accent-primary);
          padding: 0.1rem 0.4rem;
          font-weight: 700;
          border-radius: 2px;
          font-size: 0.7rem;
        }

        .req-path {
          color: var(--text-primary);
        }

        .api-response-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px dotted var(--border-color);
          padding-bottom: 0.4rem;
        }

        .res-status {
          color: #22c55e;
          font-weight: 700;
        }

        .res-time {
          color: var(--text-muted);
        }

        .api-response-body {
          color: #c9d1d9;
          white-space: pre-wrap;
          font-family: var(--font-mono);
          opacity: 0.9;
        }

        /* Project 4: Algorithm Array Visual */
        .algo-visual {
          background-color: #0b0f19;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          gap: 1.25rem;
        }

        .array-header {
          font-size: 0.7rem;
          letter-spacing: 0.1em;
          color: var(--text-muted);
        }

        .array-visual-grid {
          display: flex;
          gap: 0.5rem;
        }

        .array-box {
          width: 44px;
          height: 44px;
          border: 1px solid var(--border-color);
          border-radius: 6px;
          background-color: var(--bg-primary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-mono);
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--text-secondary);
          transition: all 0.3s ease;
          position: relative;
        }

        .array-box.window-active {
          border-color: var(--accent-primary);
          background-color: rgba(56, 189, 248, 0.03);
          color: var(--accent-primary);
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.1);
        }

        .array-pointers-row {
          display: flex;
          width: 100%;
          max-width: 290px;
          position: relative;
          height: 20px;
        }

        .pointer {
          position: absolute;
          font-size: 0.75rem;
          font-weight: 700;
          padding: 0.1rem 0.3rem;
          border-radius: 2px;
        }

        .pointer-left {
          background-color: rgba(139, 92, 246, 0.15);
          color: var(--accent-secondary);
          left: 64px; /* points to index 1 */
          animation: ptrMoveLeft 4s infinite alternate ease-in-out;
        }

        .pointer-right {
          background-color: rgba(34, 211, 238, 0.15);
          color: var(--accent-highlight);
          left: 168px; /* points to index 3 */
          animation: ptrMoveRight 4s infinite alternate ease-in-out;
        }

        .algo-equation {
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        @keyframes ptrMoveLeft {
          0% { left: 64px; }
          100% { left: 116px; } /* moves index 1 to 2 */
        }

        @keyframes ptrMoveRight {
          0% { left: 168px; }
          100% { left: 220px; } /* moves index 3 to 4 */
        }

        /* Content columns styling */
        .project-content-column {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .layout-reverse .project-content-column {
          align-items: flex-start;
          padding-left: 2rem;
        }

        @media (max-width: 992px) {
          .layout-reverse .project-content-column {
            padding-left: 0;
          }
        }

        .project-number-bg {
          position: absolute;
          top: -3.5rem;
          left: -1rem;
          font-size: 7.5rem;
          font-weight: 900;
          line-height: 1;
          color: rgba(255, 255, 255, 0.02);
          pointer-events: none;
          z-index: 0;
        }

        .project-header-meta {
          position: relative;
          z-index: 2;
          margin-bottom: 0.75rem;
        }

        .project-category-tag {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.15em;
          color: var(--accent-primary);
          text-transform: uppercase;
        }

        .project-card-title {
          font-size: clamp(1.5rem, 2.5vw, 2.25rem);
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.15;
          margin-bottom: 0.25rem;
          position: relative;
          z-index: 2;
        }

        .project-card-subtitle {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1.25rem;
          position: relative;
          z-index: 2;
          font-weight: 500;
        }

        .project-card-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: 1.5rem;
          max-width: 480px;
          position: relative;
          z-index: 2;
        }

        .project-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2rem;
          position: relative;
          z-index: 2;
        }

        .project-tag {
          font-size: 0.75rem;
          color: var(--text-secondary);
          background-color: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-color);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
        }

        .project-actions {
          position: relative;
          z-index: 2;
        }
      `}</style>
    </section>
  );
};

export default ProjectExperience;
