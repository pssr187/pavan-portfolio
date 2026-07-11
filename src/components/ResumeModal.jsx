import React, { useEffect, useRef } from 'react';
import { X, FileText, Mail, Info } from 'lucide-react';
import { developerInfo } from '../data/portfolioData';

const ResumeModal = ({ isOpen, onClose }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    // Lock scroll
    document.body.style.overflow = 'hidden';

    const previousActiveElement = document.activeElement;

    // Trap focus inside modal
    const focusableElementsString = 'button, [href], input, select, textarea, [tabindex]:not([-1])';
    let focusableElements = [];
    let firstFocusable = null;
    let lastFocusable = null;

    if (modalRef.current) {
      focusableElements = Array.from(modalRef.current.querySelectorAll(focusableElementsString));
      if (focusableElements.length > 0) {
        firstFocusable = focusableElements[0];
        lastFocusable = focusableElements[focusableElements.length - 1];
        firstFocusable.focus();
      }
    }

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }

      if (e.key === 'Tab') {
        if (!firstFocusable || !lastFocusable) return;

        if (e.shiftKey) {
          if (document.activeElement === firstFocusable) {
            lastFocusable.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusable) {
            firstFocusable.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = 'auto';
      document.removeEventListener('keydown', handleKeyDown);
      if (previousActiveElement) {
        previousActiveElement.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="resume-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="resume-modal-title">
      <div 
        className="resume-modal-container glass-card"
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="resume-close-btn" onClick={onClose} aria-label="Close resume details dialog">
          <X size={20} />
        </button>

        <div className="resume-modal-body">
          <div className="resume-icon-badge">
            <FileText size={32} />
          </div>

          <h3 id="resume-modal-title" className="resume-modal-title">RESUME STATUS</h3>
          
          <div className="resume-status-badge mono">● CURRENTLY UNDERGOING UPDATES</div>

          <p className="resume-modal-desc">
            My resume is currently being updated to reflect my latest database builds, Python algorithm completions, 
            and React labs.
          </p>

          <div className="resume-info-note">
            <Info size={16} className="note-info-icon" />
            <p>
              <strong>Academic profile CV available:</strong> If you are a recruiter or collaborator, please feel free 
              to request my CV profile directly by clicking below.
            </p>
          </div>

          <div className="resume-modal-actions">
            <a href={`mailto:${developerInfo.email}?subject=Resume Request - Pavan Palika`} className="btn btn-primary">
              REQUEST CV BY EMAIL <Mail size={14} />
            </a>
            <button onClick={onClose} className="btn btn-secondary">
              CLOSE DIALOG
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .resume-modal-overlay {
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
          animation: rfFadeIn 0.3s ease-out;
        }

        .resume-modal-container {
          width: 100%;
          max-width: 480px;
          background-color: var(--bg-secondary);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 16px;
          position: relative;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
          animation: rfScaleIn 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .resume-close-btn {
          position: absolute;
          top: 1.25rem;
          right: 1.25rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid var(--border-color);
          border-radius: 50%;
          width: 34px;
          height: 34px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-primary);
          cursor: pointer;
          transition: background-color 0.2s, border-color 0.2s;
        }

        .resume-close-btn:hover {
          background-color: rgba(255, 255, 255, 0.08);
          border-color: var(--accent-primary);
        }

        .resume-modal-body {
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .resume-icon-badge {
          width: 64px;
          height: 64px;
          border-radius: 12px;
          background-color: rgba(139, 92, 246, 0.05);
          border: 1px solid rgba(139, 92, 246, 0.15);
          color: var(--accent-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.15);
        }

        .resume-modal-title {
          font-family: var(--font-headings);
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          letter-spacing: 0.05em;
        }

        .resume-status-badge {
          font-size: 0.7rem;
          color: var(--accent-primary);
          background-color: rgba(56, 189, 248, 0.05);
          border: 1px solid rgba(56, 189, 248, 0.15);
          padding: 0.25rem 0.75rem;
          border-radius: 4px;
          margin-bottom: 1.5rem;
          font-weight: 700;
        }

        .resume-modal-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .resume-info-note {
          display: flex;
          gap: 0.75rem;
          text-align: left;
          background-color: rgba(255, 255, 255, 0.01);
          border: 1px solid var(--border-color);
          padding: 1rem;
          border-radius: 6px;
          margin-bottom: 2rem;
          align-items: flex-start;
        }

        .note-info-icon {
          color: var(--accent-highlight);
          flex-shrink: 0;
          margin-top: 0.15rem;
        }

        .resume-info-note p {
          font-size: 0.8rem;
          line-height: 1.4;
          color: var(--text-secondary);
        }

        .resume-modal-actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          width: 100%;
        }

        @keyframes rfFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes rfScaleIn {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ResumeModal;
