import React, { useState, useEffect, useRef } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import Github from './GithubIcon';
import { developerInfo } from '../data/portfolioData';

const Hero = ({ onOpenResume }) => {
  const [identityIndex, setIdentityIndex] = useState(0);
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  const identities = [
    "SOFTWARE DEVELOPER",
    "AI & ML ENTHUSIAST",
    "FULL-STACK LEARNER",
    "AUTOMATION EXPLORER",
    "PROBLEM SOLVER"
  ];

  // Rotate identities
  useEffect(() => {
    const interval = setInterval(() => {
      setIdentityIndex((prev) => (prev + 1) % identities.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Canvas Particle Animation
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const mouse = { x: null, y: null, radius: 120 };

    // Respect reduced motion
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const isMobile = window.innerWidth < 768;
    const particleCount = isMobile ? 25 : 70;
    const connectionDist = isMobile ? 70 : 110;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce bounds
        if (this.x < 0 || this.x > canvas.width) this.vx = -this.vx;
        if (this.y < 0 || this.y > canvas.height) this.vy = -this.vy;

        // Mouse attraction/displacement
        if (mouse.x !== null && mouse.y !== null && !isMobile) {
          const dx = mouse.x - this.x;
          const dy = mouse.y - this.y;
          const dist = Math.hypot(dx, dy);
          if (dist < mouse.radius) {
            // Apply subtle drift toward mouse
            this.x += dx * 0.005;
            this.y += dy * 0.005;
          }
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.4)';
        ctx.fill();
      }
    }

    const initParticles = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const handleMouseLeave = () => {
      mouse.x = null;
      mouse.y = null;
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Update & Draw particles
      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.hypot(dx, dy);

          if (dist < connectionDist) {
            const alpha = (1 - dist / connectionDist) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Listeners
    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseleave', handleMouseLeave);

    // Initial setup
    resizeCanvas();
    animate();

    // Pause on page tab hidden
    const handleVisibilityChange = () => {
      if (document.hidden) {
        cancelAnimationFrame(animationFrameId);
      } else {
        animate();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('mousemove', handleMouseMove);
      if (canvas) canvas.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const target = document.getElementById('projects');
    if (target) {
      const offset = 80;
      const targetPos = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: targetPos, behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero-section" ref={containerRef}>
      {/* Background Interactive Nodes */}
      <canvas ref={canvasRef} className="hero-canvas-bg" aria-hidden="true" />
      
      <div className="bg-grid-overlay" />

      <div className="hero-container">
        <div className="hero-status-wrapper">
          <span className="status-dot"></span>
          <span className="status-text mono">{developerInfo.status}</span>
        </div>

        <div className="hero-intro-text mono">HELLO, I'M</div>
        
        <h1 className="hero-title">
          <span className="hero-title-first">PAVAN</span>
          <span className="hero-title-last">PALIKA</span>
          <span className="hero-sweep-line"></span>
        </h1>

        {/* Identity Cycle Slider */}
        <div className="hero-identity-carousel">
          <div 
            className="identity-slider" 
            style={{ transform: `translateY(-${identityIndex * 40}px)` }}
          >
            {identities.map((identity, idx) => (
              <div key={idx} className="identity-item mono">
                {identity}
              </div>
            ))}
          </div>
        </div>

        <p className="hero-statement">{developerInfo.shortAbout}</p>

        <div className="hero-ctas">
          <a href="#projects" className="btn btn-primary" onClick={handleScrollToProjects} data-cursor="cta">
            EXPLORE MY WORK <ArrowRight className="cta-arrow" size={16} />
          </a>
          <button onClick={onOpenResume} className="btn btn-secondary">
            VIEW RESUME
          </button>
        </div>

        <div className="hero-socials">
          <a 
            href={developerInfo.github} 
            target="_blank" 
            rel="noopener noreferrer" 
            aria-label="GitHub Profile"
            className="hero-social-link"
          >
            <Github size={20} />
          </a>
          <a 
            href={`mailto:${developerInfo.email}`} 
            aria-label="Send Email"
            className="hero-social-link"
          >
            <Mail size={20} />
          </a>
        </div>
      </div>

      <div className="hero-scroll-indicator">
        <span className="scroll-label mono">SCROLL TO EXPLORE</span>
        <div className="scroll-line-wrapper">
          <span className="scroll-line"></span>
        </div>
      </div>

      <style>{`
        .hero-section {
          min-height: 100vh;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--bg-primary);
          overflow: hidden;
          padding: 6rem 1.5rem 4rem;
        }

        .hero-canvas-bg {
          position: absolute;
          inset: 0;
          pointer-events: all;
          z-index: 0;
        }

        .hero-container {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 900px;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .hero-status-wrapper {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(56, 189, 248, 0.05);
          border: 1px solid rgba(56, 189, 248, 0.15);
          padding: 0.5rem 1rem;
          border-radius: 9999px;
          margin-bottom: 2rem;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          background-color: #38BDF8;
          border-radius: 50%;
          display: inline-block;
          animation: gentlePulse 2s infinite ease-in-out;
        }

        .status-text {
          font-size: 0.75rem;
          color: #38BDF8;
          font-weight: 500;
          letter-spacing: 0.05em;
        }

        .hero-intro-text {
          font-size: 0.9rem;
          color: var(--accent-secondary);
          letter-spacing: 0.2em;
          margin-bottom: 1rem;
        }

        .hero-title {
          font-size: clamp(3rem, 10vw, 6.5rem);
          font-weight: 800;
          line-height: 0.95;
          letter-spacing: -0.03em;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .hero-title-first {
          color: var(--text-primary);
        }

        .hero-title-last {
          background: linear-gradient(to right, #F5F7FF, #38BDF8, #8B5CF6);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .hero-identity-carousel {
          height: 40px;
          overflow: hidden;
          position: relative;
          margin-bottom: 1.5rem;
          width: 100%;
        }

        .identity-slider {
          transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .identity-item {
          height: 40px;
          font-size: clamp(1.2rem, 3vw, 1.8rem);
          font-weight: 700;
          color: var(--accent-primary);
          letter-spacing: 0.05em;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-statement {
          font-size: clamp(1.1rem, 2vw, 1.35rem);
          color: var(--text-secondary);
          max-width: 650px;
          line-height: 1.5;
          margin-bottom: 2.5rem;
        }

        .hero-ctas {
          display: flex;
          gap: 1rem;
          margin-bottom: 3.5rem;
        }

        @media (max-width: 480px) {
          .hero-ctas {
            flex-direction: column;
            width: 100%;
            max-width: 280px;
          }
        }

        .hero-socials {
          display: flex;
          gap: 1.5rem;
        }

        .hero-social-link {
          color: var(--text-muted);
          transition: color 0.3s ease, transform 0.3s ease;
        }

        .hero-social-link:hover {
          color: var(--text-primary);
          transform: translateY(-2px);
        }

        /* Scroll indicator */
        .hero-scroll-indicator {
          position: absolute;
          bottom: 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          opacity: 0.7;
          pointer-events: none;
        }

        .scroll-label {
          font-size: 0.7rem;
          letter-spacing: 0.15em;
          color: var(--text-muted);
        }

        .scroll-line-wrapper {
          height: 40px;
          width: 1px;
          background-color: rgba(255, 255, 255, 0.1);
          position: relative;
          overflow: hidden;
        }

        .scroll-line {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 50%;
          background: linear-gradient(to bottom, var(--accent-primary), transparent);
          animation: scrollDown 2s infinite ease-in-out;
        }

        @keyframes scrollDown {
          0% { transform: translateY(-100%); }
          80%, 100% { transform: translateY(200%); }
        }

        @keyframes gentlePulse {
          0% { transform: scale(1); opacity: 0.6; box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.4); }
          50% { transform: scale(1.2); opacity: 1; box-shadow: 0 0 6px 2px rgba(56, 189, 248, 0.2); }
          100% { transform: scale(1); opacity: 0.6; box-shadow: 0 0 0 0 rgba(56, 189, 248, 0.4); }
        }
      `}</style>
    </section>
  );
};

export default Hero;
