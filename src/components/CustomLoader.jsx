import React, { useEffect, useState } from 'react';

const CustomLoader = ({ onComplete }) => {
  const [stage, setStage] = useState(0); // 0: INITIALIZING..., 1: LOADING JOURNEY..., 2: PAVAN PALIKA, 3: FADE OUT
  const [isBypassed, setIsBypassed] = useState(false);

  useEffect(() => {
    // Check session storage
    if (sessionStorage.getItem('pavan_portfolio_visited')) {
      setIsBypassed(true);
      onComplete();
      return;
    }

    // Step 1: Initializing Developer Profile (0ms - 700ms)
    const t1 = setTimeout(() => {
      setStage(1);
    }, 700);

    // Step 2: Loading Journey (700ms - 1400ms)
    const t2 = setTimeout(() => {
      setStage(2);
    }, 1400);

    // Step 3: Pavan Palika + Light Sweep (1400ms - 2200ms)
    const t3 = setTimeout(() => {
      setStage(3); // Start fade out
    }, 2200);

    // Step 4: Call onComplete (2500ms)
    const t4 = setTimeout(() => {
      sessionStorage.setItem('pavan_portfolio_visited', 'true');
      onComplete();
    }, 2500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  // If user requested reduced motion or is bypassed, skip loading
  if (isBypassed) return null;

  return (
    <div className={`loader-container ${stage === 3 ? 'fade-out' : ''}`}>
      <div className="loader-content">
        {stage === 0 && (
          <div className="loader-text mono">
            <span className="dot-pulse">●</span> INITIALIZING DEVELOPER PROFILE...
          </div>
        )}
        {stage === 1 && (
          <div className="loader-text mono">
            <span className="dot-pulse-purple">●</span> LOADING JOURNEY...
          </div>
        )}
        {stage >= 2 && (
          <h1 className="loader-name">
            PAVAN PALIKA
            <span className="light-sweep"></span>
          </h1>
        )}
      </div>

      <style>{`
        .loader-container {
          position: fixed;
          inset: 0;
          background-color: #05070D;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 99999;
          transition: opacity 0.4s ease-in-out, visibility 0.4s ease-in-out;
        }
        
        .loader-container.fade-out {
          opacity: 0;
          visibility: hidden;
        }

        .loader-content {
          text-align: center;
          position: relative;
        }

        .loader-text {
          font-size: 0.9rem;
          color: #9CA6BD;
          letter-spacing: 0.15em;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          animation: textPulse 1s infinite alternate;
        }

        .dot-pulse {
          color: #38BDF8;
          animation: pulse 0.6s infinite alternate;
        }

        .dot-pulse-purple {
          color: #8B5CF6;
          animation: pulse 0.6s infinite alternate;
        }

        .loader-name {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(2.5rem, 5vw, 5rem);
          font-weight: 700;
          color: #F5F7FF;
          letter-spacing: 0.05em;
          position: relative;
          overflow: hidden;
          padding: 0.5rem 1rem;
        }

        .light-sweep {
          position: absolute;
          top: 0;
          left: -100%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(56, 189, 248, 0.4),
            transparent
          );
          transform: skewX(-25deg);
          animation: sweep 1.2s ease-out forwards;
        }

        @keyframes pulse {
          0% { opacity: 0.3; }
          100% { opacity: 1; }
        }

        @keyframes textPulse {
          0% { transform: translateY(0); }
          100% { transform: translateY(-2px); }
        }

        @keyframes sweep {
          0% { left: -100%; }
          100% { left: 150%; }
        }
      `}</style>
    </div>
  );
};

export default CustomLoader;
