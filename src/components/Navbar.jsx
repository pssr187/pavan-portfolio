import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Github from './GithubIcon';
import { developerInfo } from '../data/portfolioData';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Journey', href: '#journey', id: 'journey' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);

    // Intersection Observer for Active Navigation Section
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Trigger when section occupies the middle portion
      threshold: 0,
    };

    const observerCallback = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    navItems.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const handleNavLinkClick = (e, href, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    
    const targetElement = document.getElementById(id);
    if (targetElement) {
      const navbarHeight = 80;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
    }
  };

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="#home" className="navbar-logo" onClick={(e) => handleNavLinkClick(e, '#home', 'home')}>
          PAVAN<span className="logo-dot">.</span>
        </a>

        {/* Desktop Links */}
        <div className="navbar-links-desktop">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={(e) => handleNavLinkClick(e, item.href, item.id)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={developerInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link-github"
            aria-label="GitHub Profile"
          >
            <Github size={20} />
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="navbar-toggle-btn"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`navbar-overlay-mobile ${isMobileMenuOpen ? 'open' : ''}`}>
        <div className="mobile-menu-links">
          {navItems.map((item, index) => (
            <a
              key={item.id}
              href={item.href}
              className={`mobile-nav-link ${activeSection === item.id ? 'active' : ''}`}
              style={{ transitionDelay: `${index * 0.08}s` }}
              onClick={(e) => handleNavLinkClick(e, item.href, item.id)}
            >
              <span className="mobile-link-num">{`0${index + 1}.`}</span>
              {item.label}
            </a>
          ))}
          <a
            href={developerInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-github-btn btn btn-secondary"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Github size={18} /> VISIT GITHUB
          </a>
        </div>
      </div>

      <style>{`
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          height: 80px;
          display: flex;
          align-items: center;
          z-index: 9999;
          transition: background-color 0.4s ease, border-bottom 0.4s ease, height 0.4s ease;
          border-bottom: 1px solid transparent;
        }

        .navbar.scrolled {
          background-color: rgba(5, 7, 13, 0.75);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          height: 70px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.06);
        }

        .navbar-container {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 1.5rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .navbar-logo {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #F5F7FF;
          text-decoration: none;
          letter-spacing: 0.05em;
        }

        .logo-dot {
          color: #38BDF8;
        }

        .navbar-links-desktop {
          display: flex;
          align-items: center;
          gap: 2.25rem;
        }

        @media (max-width: 768px) {
          .navbar-links-desktop {
            display: none;
          }
        }

        .nav-link {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.85rem;
          color: #9CA6BD;
          text-decoration: none;
          transition: color 0.3s ease;
          position: relative;
          padding: 0.5rem 0;
        }

        .nav-link:hover, .nav-link.active {
          color: #F5F7FF;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0;
          height: 2px;
          background: linear-gradient(90deg, #38BDF8, #8B5CF6);
          transition: width 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .nav-link.active::after {
          width: 100%;
        }

        .nav-link-github {
          color: #9CA6BD;
          display: flex;
          align-items: center;
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .nav-link-github:hover {
          color: #38BDF8;
          transform: translateY(-2px);
        }

        .navbar-toggle-btn {
          display: none;
          background: none;
          border: none;
          color: #F5F7FF;
          cursor: pointer;
          z-index: 10000;
        }

        @media (max-width: 768px) {
          .navbar-toggle-btn {
            display: block;
          }
        }

        /* Mobile Menu Overlay */
        .navbar-overlay-mobile {
          position: fixed;
          inset: 0;
          background-color: #05070D;
          z-index: 9998;
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.4s ease, visibility 0.4s ease;
        }

        .navbar-overlay-mobile.open {
          opacity: 1;
          visibility: visible;
        }

        .mobile-menu-links {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2rem;
          width: 100%;
          padding: 2rem;
        }

        .mobile-nav-link {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2rem;
          color: #9CA6BD;
          text-decoration: none;
          font-weight: 500;
          display: flex;
          align-items: center;
          gap: 1rem;
          transform: translateY(20px);
          opacity: 0;
          transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease;
        }

        .navbar-overlay-mobile.open .mobile-nav-link {
          transform: translateY(0);
          opacity: 1;
        }

        .mobile-nav-link:hover, .mobile-nav-link.active {
          color: #F5F7FF;
        }

        .mobile-link-num {
          font-family: 'JetBrains Mono', monospace;
          font-size: 1rem;
          color: #38BDF8;
        }

        .mobile-github-btn {
          margin-top: 1.5rem;
          width: auto;
          display: inline-flex;
          padding: 0.75rem 1.5rem;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;
