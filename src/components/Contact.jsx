import React, { useState } from 'react';
import { developerInfo } from '../data/portfolioData';
import { Mail, Copy, Check, Send, AlertCircle } from 'lucide-react';
import Github from './GithubIcon';

const Contact = () => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(developerInfo.email)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      })
      .catch((err) => {
        console.error('Failed to copy text: ', err);
      });
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters long';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      // Simulate frontend submission
      setSubmitted(true);
    }
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
    setErrors({});
  };

  // Generate mailto link parameters for fallback execution
  const mailtoLink = `mailto:${developerInfo.email}?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(`Hello Pavan,\n\n${formData.message}\n\nBest regards,\n${formData.name} (${formData.email})`)}`;

  return (
    <section id="contact" className="contact-section">
      <div className="bg-grid-overlay" />
      <div className="glow-blur" style={{ bottom: '5%', left: '50%', transform: 'translateX(-50%)', background: 'radial-gradient(circle, rgba(56, 189, 248, 0.1) 0%, transparent 60%)' }} />

      <div className="section">
        <div className="section-meta">06 // CONTACT</div>
        
        <div className="contact-grid">
          {/* Column 1: Info and CTAs */}
          <div className="contact-info-col">
            <h2 className="section-title">
              HAVE AN IDEA?<br />
              <span className="text-gradient">LET'S BUILD SOMETHING MEANINGFUL.</span>
            </h2>
            <p className="contact-desc">
              I'm interested in learning opportunities, software development projects, collaborations, and 
              conversations about technology, AI, and innovative ideas.
            </p>

            <div className="contact-actions-wrapper">
              {/* Copy-to-clipboard Email button */}
              <button 
                onClick={handleCopyEmail} 
                className={`email-copy-pill ${copied ? 'copied' : ''}`}
                aria-label="Copy email address to clipboard"
              >
                <Mail size={16} />
                <span className="email-addr mono">{developerInfo.email}</span>
                <span className="copy-indicator mono">
                  {copied ? <><Check size={14} /> COPIED</> : <><Copy size={14} /> COPY EMAIL</>}
                </span>
              </button>

              <a 
                href={developerInfo.github} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-secondary contact-github-btn"
              >
                <Github size={16} /> EXPLORE GITHUB
              </a>
            </div>
          </div>

          {/* Column 2: Form */}
          <div className="contact-form-col">
            {submitted ? (
              <div className="form-success-card glass-card">
                <div className="success-icon-wrapper">
                  <Check size={32} />
                </div>
                <h3 className="success-title">MESSAGE VALIDATED</h3>
                <p className="success-text">
                  Thank you! Your message was validated correctly.
                </p>
                <p className="success-note">
                  [!IMPORTANT] Since this is a serverless frontend portfolio, submissions aren't stored in a database. 
                  To send this message directly, click the button below to launch your email client with pre-filled content.
                </p>
                <div className="success-actions">
                  <a href={mailtoLink} className="btn btn-primary">
                    LAUNCH EMAIL CLIENT
                  </a>
                  <button onClick={resetForm} className="btn btn-secondary">
                    SEND ANOTHER MESSAGE
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form glass-card" noValidate>
                <div className="form-field-group">
                  <div className="form-field">
                    <label htmlFor="form-name" className="form-label mono">NAME *</label>
                    <input
                      type="text"
                      id="form-name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`form-input ${errors.name ? 'input-error' : ''}`}
                      placeholder="Your Name"
                      aria-describedby={errors.name ? "name-error" : undefined}
                      required
                    />
                    {errors.name && (
                      <span id="name-error" className="field-error-msg mono">
                        <AlertCircle size={12} /> {errors.name}
                      </span>
                    )}
                  </div>

                  <div className="form-field">
                    <label htmlFor="form-email" className="form-label mono">EMAIL *</label>
                    <input
                      type="email"
                      id="form-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`form-input ${errors.email ? 'input-error' : ''}`}
                      placeholder="you@example.com"
                      aria-describedby={errors.email ? "email-error" : undefined}
                      required
                    />
                    {errors.email && (
                      <span id="email-error" className="field-error-msg mono">
                        <AlertCircle size={12} /> {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="form-field">
                  <label htmlFor="form-subject" className="form-label mono">SUBJECT *</label>
                  <input
                    type="text"
                    id="form-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`form-input ${errors.subject ? 'input-error' : ''}`}
                    placeholder="Project Inquiry / Collaboration"
                    aria-describedby={errors.subject ? "subject-error" : undefined}
                    required
                  />
                  {errors.subject && (
                    <span id="subject-error" className="field-error-msg mono">
                      <AlertCircle size={12} /> {errors.subject}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="form-message" className="form-label mono">MESSAGE *</label>
                  <textarea
                    id="form-message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`form-input form-textarea ${errors.message ? 'input-error' : ''}`}
                    placeholder="Describe your idea or message (minimum 10 characters)..."
                    rows="5"
                    aria-describedby={errors.message ? "message-error" : undefined}
                    required
                  ></textarea>
                  {errors.message && (
                    <span id="message-error" className="field-error-msg mono">
                      <AlertCircle size={12} /> {errors.message}
                    </span>
                  )}
                </div>

                <button type="submit" className="btn btn-primary form-submit-btn">
                  SEND MESSAGE <Send size={14} />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .contact-section {
          position: relative;
          background-color: var(--bg-primary);
          overflow: hidden;
          padding: 8rem 0;
          border-bottom: 1px solid var(--border-color);
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 4rem;
          margin-top: 3.5rem;
          align-items: start;
        }

        @media (max-width: 992px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        .contact-desc {
          font-size: 1.1rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 2.5rem;
          max-width: 500px;
        }

        .contact-actions-wrapper {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 1.25rem;
        }

        /* Copy Email Pill Button */
        .email-copy-pill {
          display: flex;
          align-items: center;
          background-color: var(--bg-secondary);
          border: 1px solid var(--border-color);
          border-radius: 30px;
          overflow: hidden;
          height: 48px;
          padding: 0 0 0 1.25rem;
          color: var(--text-primary);
          cursor: pointer;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .email-copy-pill:hover {
          border-color: var(--accent-primary);
          box-shadow: 0 0 15px rgba(56, 189, 248, 0.1);
        }

        .email-addr {
          font-size: 0.85rem;
          font-weight: 500;
          margin: 0 1.5rem 0 0.75rem;
        }

        .copy-indicator {
          display: flex;
          align-items: center;
          gap: 0.4rem;
          background: rgba(255, 255, 255, 0.03);
          border-left: 1px solid var(--border-color);
          height: 100%;
          padding: 0 1.25rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--accent-primary);
          transition: background-color 0.3s ease, color 0.3s ease;
        }

        .email-copy-pill:hover .copy-indicator {
          background-color: rgba(56, 189, 248, 0.05);
        }

        .email-copy-pill.copied .copy-indicator {
          background-color: rgba(34, 211, 238, 0.1);
          color: var(--accent-highlight);
        }

        .contact-github-btn {
          height: 48px;
          border-radius: 30px;
          padding: 0 2rem;
        }

        /* Form styling */
        .contact-form {
          padding: 2.5rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-field-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }

        @media (max-width: 600px) {
          .form-field-group {
            grid-template-columns: 1fr;
          }
        }

        .form-field {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-label {
          font-size: 0.7rem;
          color: var(--text-muted);
          font-weight: 600;
          letter-spacing: 0.1em;
        }

        .form-input {
          background-color: rgba(0, 0, 0, 0.2);
          border: 1px solid var(--border-color);
          border-radius: 6px;
          height: 44px;
          padding: 0 1rem;
          color: var(--text-primary);
          font-family: var(--font-body);
          font-size: 0.95rem;
          transition: border-color 0.3s ease, box-shadow 0.3s ease;
        }

        .form-textarea {
          height: auto;
          padding: 0.85rem 1rem;
          resize: vertical;
        }

        .form-input:focus {
          border-color: var(--accent-primary);
          box-shadow: 0 0 10px rgba(56, 189, 248, 0.1);
          outline: none;
        }

        .form-input.input-error {
          border-color: #ef4444;
        }

        .field-error-msg {
          font-size: 0.7rem;
          color: #ef4444;
          display: flex;
          align-items: center;
          gap: 0.25rem;
          margin-top: 0.15rem;
        }

        .form-submit-btn {
          align-self: flex-start;
          height: 44px;
          border-radius: 6px;
        }

        @media (max-width: 600px) {
          .form-submit-btn {
            width: 100%;
          }
        }

        /* Success screen card */
        .form-success-card {
          padding: 3rem 2rem;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          animation: scaleReveal 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .success-icon-wrapper {
          width: 64px;
          height: 64px;
          border-radius: 50%;
          background-color: rgba(34, 211, 238, 0.05);
          border: 2px solid var(--accent-highlight);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-highlight);
          margin-bottom: 1.5rem;
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.2);
        }

        .success-title {
          font-family: var(--font-headings);
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          letter-spacing: 0.05em;
        }

        .success-text {
          font-size: 0.95rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .success-note {
          font-size: 0.8rem;
          line-height: 1.45;
          color: var(--accent-primary);
          background-color: rgba(56, 189, 248, 0.03);
          border: 1px solid rgba(56, 189, 248, 0.1);
          padding: 1rem;
          border-radius: 6px;
          max-width: 420px;
          margin-bottom: 2.25rem;
          text-align: left;
        }

        .success-actions {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
          justify-content: center;
        }

        @keyframes scaleReveal {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </section>
  );
};

export default Contact;
