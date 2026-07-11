import React from 'react';
import { developerInfo } from '../data/portfolioData';
import { Mail } from 'lucide-react';
import Github from './GithubIcon';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-bg-text-wrapper" aria-hidden="true">
        <span className="footer-bg-text">PAVAN.</span>
      </div>

      <div className="section footer-container">
        <div className="footer-top-row">
          <div className="footer-identity-card">
            <h3 className="footer-name">{developerInfo.name}</h3>
            <p className="footer-tagline mono">
              Software Developer <span className="tagline-sep">•</span> AI Explorer <span className="tagline-sep">•</span> Continuous Learner
            </p>
          </div>

          <div className="footer-socials">
            <a 
              href={developerInfo.github} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="footer-social-btn"
              aria-label="GitHub Profile"
            >
              <Github size={20} />
            </a>
            <a 
              href={`mailto:${developerInfo.email}`} 
              className="footer-social-btn"
              aria-label="Send Email"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        <div className="footer-bottom-row">
          <span className="footer-copyright mono">
            &copy; {currentYear} // DESIGNED & BUILT BY PAVAN PALIKA
          </span>
          <span className="footer-statement mono">
            LEARNING. BUILDING. IMPROVING.
          </span>
        </div>
      </div>

      <style>{`
        .footer-section {
          position: relative;
          background-color: var(--bg-primary);
          overflow: hidden;
          padding: 6rem 0 3rem;
          border-top: 1px solid var(--border-color);
        }

        /* Large faded text background */
        .footer-bg-text-wrapper {
          position: absolute;
          bottom: -2rem;
          left: 50%;
          transform: translateX(-50%);
          pointer-events: none;
          z-index: 0;
          user-select: none;
        }

        .footer-bg-text {
          font-family: var(--font-headings);
          font-size: clamp(6rem, 18vw, 15rem);
          font-weight: 900;
          color: rgba(255, 255, 255, 0.015);
          line-height: 1;
          letter-spacing: -0.05em;
          text-transform: uppercase;
        }

        .footer-container {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          gap: 3.5rem;
        }

        .footer-top-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 2rem;
        }

        @media (max-width: 600px) {
          .footer-top-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .footer-name {
          font-size: 1.5rem;
          font-weight: 700;
          letter-spacing: 0.02em;
          margin-bottom: 0.5rem;
        }

        .footer-tagline {
          font-size: 0.75rem;
          color: var(--text-muted);
          letter-spacing: 0.05em;
        }

        .tagline-sep {
          color: var(--accent-primary);
          margin: 0 0.4rem;
        }

        .footer-socials {
          display: flex;
          gap: 1rem;
        }

        .footer-social-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background-color: var(--bg-secondary);
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          transition: border-color 0.3s ease, color 0.3s ease, transform 0.3s ease;
        }

        .footer-social-btn:hover {
          color: var(--text-primary);
          border-color: var(--accent-primary);
          transform: translateY(-2px);
        }

        /* Bottom Row details */
        .footer-bottom-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          border-top: 1px solid var(--border-color);
          padding-top: 2rem;
        }

        @media (max-width: 600px) {
          .footer-bottom-row {
            flex-direction: column;
            align-items: flex-start;
          }
        }

        .footer-copyright {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .footer-statement {
          font-size: 0.75rem;
          color: var(--accent-primary);
          letter-spacing: 0.1em;
          font-weight: 500;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
