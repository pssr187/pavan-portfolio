import React, { useEffect, useRef } from 'react';
import { X, Cpu, Lightbulb, Compass, Award } from 'lucide-react';

const ProjectDetailModal = ({ project, onClose, triggerRef }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    // Lock background scroll
    document.body.style.overflow = 'hidden';

    // Store active element to restore later
    const previousActiveElement = document.activeElement;

    // Focus modal close button or container on open
    const focusableElementsString = 'button, [href], input, select, textarea, [tabindex]:not([-1])';
    let focusableElements = [];
    let firstFocusableElement = null;
    let lastFocusableElement = null;

    if (modalRef.current) {
      focusableElements = Array.from(modalRef.current.querySelectorAll(focusableElementsString));
      if (focusableElements.length > 0) {
        firstFocusableElement = focusableElements[0];
        lastFocusableElement = focusableElements[focusableElements.length - 1];
        // Focus the first element (close button)
        firstFocusableElement.focus();
      }
    }

    const handleKeyDown = (e) => {
      // Close on Escape
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      // Trap Focus
      if (e.key === 'Tab') {
        if (!firstFocusableElement || !lastFocusableElement) return;

        if (e.shiftKey) {
          /* shift + tab */
          if (document.activeElement === firstFocusableElement) {
            lastFocusableElement.focus();
            e.preventDefault();
          }
        } else {
          /* tab */
          if (document.activeElement === lastFocusableElement) {
            firstFocusableElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      // Restore background scroll
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', handleKeyDown);
      // Restore focus to original element
      if (triggerRef && triggerRef.current) {
        triggerRef.current.focus();
      } else if (previousActiveElement) {
        previousActiveElement.focus();
      }
    };
  }, [onClose, triggerRef]);

  if (!project) return null;

  return (
    <div className="modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div 
        className="modal-container glass-card" 
        ref={modalRef} 
        onClick={(e) => e.stopPropagation()}
      >
        <button className="modal-close-btn" onClick={onClose} aria-label="Close details modal">
          <X size={20} />
        </button>

        <div className="modal-scroll-body">
          <span className="modal-category mono">{project.category}</span>
          <h3 id="modal-title" className="modal-title">{project.title}</h3>
          <h4 className="modal-subtitle mono">{project.subtitle}</h4>

          <div className="modal-tech-row">
            {project.tech.map((t, idx) => (
              <span key={idx} className="modal-tech-tag mono">{t}</span>
            ))}
          </div>

          <div className="modal-content-grid">
            <div className="modal-main-section">
              <h5 className="modal-section-title"><Cpu size={16} /> PROJECT OVERVIEW</h5>
              <p className="modal-text">{project.details.overview}</p>

              <h5 className="modal-section-title"><Compass size={16} /> WHAT I EXPLORED</h5>
              <p className="modal-text">{project.details.explored}</p>

              <h5 className="modal-section-title"><Lightbulb size={16} /> KEY CHALLENGES</h5>
              <p className="modal-text">{project.details.challenges}</p>
            </div>

            <div className="modal-sidebar-section">
              <div className="modal-sidebar-card">
                <h5 className="modal-section-title"><Award size={16} /> KEY LEARNINGS</h5>
                <p className="modal-text">{project.details.learned}</p>
              </div>

              <div className="modal-sidebar-card">
                <h5 className="modal-section-title">CONCEPTS MASTERED</h5>
                <p className="modal-text font-mono-desc">{project.details.concepts}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .modal-overlay {
          position: fixed;
          inset: 0;
          background-color: rgba(5, 7, 13, 0.85);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10000;
          padding: 1.5rem;
          animation: modalFadeIn 0.3s ease-out;
        }

        .modal-container {
          width: 100%;
          max-width: 850px;
          max-height: 85vh;
          overflow: hidden;
          background-color: var(--bg-secondary);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          position: relative;
          display: flex;
          flex-direction: column;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
          animation: modalScaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .modal-close-btn {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          border-radius: 50%;
          width: 38px;
          height: 38px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          cursor: pointer;
          transition: background-color 0.2s, border-color 0.2s, transform 0.2s;
          z-index: 10;
        }

        .modal-close-btn:hover {
          background-color: rgba(255, 255, 255, 0.08);
          border-color: var(--accent-primary);
          transform: rotate(90deg);
        }

        .modal-scroll-body {
          overflow-y: auto;
          padding: 3rem;
          flex: 1;
        }

        @media (max-width: 768px) {
          .modal-scroll-body {
            padding: 2rem;
          }
        }

        .modal-category {
          font-size: 0.75rem;
          color: var(--accent-primary);
          letter-spacing: 0.15em;
          display: block;
          margin-bottom: 0.5rem;
        }

        .modal-title {
          font-size: clamp(1.5rem, 3vw, 2.25rem);
          font-weight: 800;
          color: var(--text-primary);
          line-height: 1.2;
          margin-bottom: 0.25rem;
        }

        .modal-subtitle {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          display: block;
        }

        .modal-tech-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2rem;
          border-bottom: 1px solid var(--border-color);
          padding-bottom: 1.5rem;
        }

        .modal-tech-tag {
          font-size: 0.75rem;
          color: var(--accent-highlight);
          background-color: rgba(34, 211, 238, 0.05);
          border: 1px solid rgba(34, 211, 238, 0.15);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
        }

        .modal-content-grid {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2.5rem;
        }

        @media (max-width: 768px) {
          .modal-content-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
        }

        .modal-section-title {
          font-family: var(--font-headings);
          font-size: 0.875rem;
          font-weight: 700;
          letter-spacing: 0.05em;
          color: var(--text-primary);
          margin-bottom: 0.75rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          border-left: 2px solid var(--accent-primary);
          padding-left: 0.5rem;
        }

        .modal-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .font-mono-desc {
          font-family: var(--font-mono);
          font-size: 0.8rem;
          color: var(--accent-highlight);
        }

        .modal-sidebar-card {
          background-color: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--border-color);
          padding: 1.5rem;
          border-radius: 8px;
          margin-bottom: 1.5rem;
        }

        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes modalScaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ProjectDetailModal;
