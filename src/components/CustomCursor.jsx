import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [ringPosition, setRingPosition] = useState({ x: -100, y: -100 });
  const [hoverState, setHoverState] = useState('default'); // 'default', 'hover', 'project', 'cta'
  const [isVisible, setIsVisible] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(true);

  useEffect(() => {
    // Check if it's a touch device
    const touchCheck = () => {
      if (window.matchMedia('(pointer: coarse)').matches) {
        setIsTouchDevice(true);
      } else {
        setIsTouchDevice(false);
      }
    };

    touchCheck();
    window.addEventListener('resize', touchCheck);

    // Respect reduced motion
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reducedMotionQuery.matches) {
      return;
    }

    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    // Smooth delay for outer ring using requestAnimationFrame
    let ringFrameId;
    const updateRing = () => {
      setRingPosition((prev) => {
        const dx = position.x - prev.x;
        const dy = position.y - prev.y;
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15,
        };
      });
      ringFrameId = requestAnimationFrame(updateRing);
    };
    ringFrameId = requestAnimationFrame(updateRing);

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;

      // Check if project card
      if (target.closest('.project-card') || target.closest('[data-cursor="project"]')) {
        setHoverState('project');
        return;
      }

      // Check if CTA arrow indicator
      if (target.closest('.cta-arrow') || target.closest('[data-cursor="cta"]')) {
        setHoverState('cta');
        return;
      }

      // Check if general interactive element
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') || 
        target.tagName === 'INPUT' || 
        target.tagName === 'TEXTAREA' || 
        target.tagName === 'SELECT' || 
        target.getAttribute('role') === 'button' ||
        target.classList.contains('interactive-hover');
        
      if (isInteractive) {
        setHoverState('hover');
      } else {
        setHoverState('default');
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('resize', touchCheck);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
      cancelAnimationFrame(ringFrameId);
    };
  }, [position]);

  if (isTouchDevice || !isVisible) return null;

  return (
    <>
      <div 
        className="custom-cursor" 
        style={{ left: `${position.x}px`, top: `${position.y}px` }} 
      />
      <div 
        className={`custom-cursor-ring ${
          hoverState === 'hover' ? 'hover-state' : 
          hoverState === 'project' ? 'project-state' : 
          hoverState === 'cta' ? 'cta-state' : ''
        }`} 
        style={{ left: `${ringPosition.x}px`, top: `${ringPosition.y}px` }}
      >
        {hoverState === 'project' && <span className="cursor-label-view">VIEW</span>}
        {hoverState === 'cta' && (
          <svg className="cursor-arrow-svg" viewBox="0 0 24 24" width="16" height="16">
            <path fill="none" stroke="currentColor" strokeWidth="2.5" d="M5 12h14M12 5l7 7-7 7" />
          </svg>
        )}
      </div>

      <style>{`
        /* Hide system cursor for body ONLY if custom cursor is active */
        @media (pointer: fine) {
          body, a, button, [role="button"], input, textarea {
            cursor: none;
          }
        }
        
        .custom-cursor {
          width: 8px;
          height: 8px;
          background-color: #38BDF8;
          border-radius: 50%;
          position: fixed;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 10000;
          mix-blend-mode: difference;
        }

        .custom-cursor-ring {
          width: 32px;
          height: 32px;
          border: 1px solid rgba(56, 189, 248, 0.4);
          border-radius: 50%;
          position: fixed;
          transform: translate(-50%, -50%);
          pointer-events: none;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: width 0.2s ease, height 0.2s ease, border-color 0.2s ease, background-color 0.2s ease, border-radius 0.2s ease;
        }

        /* Hover Interactive Elements state */
        .custom-cursor-ring.hover-state {
          width: 48px;
          height: 48px;
          border-color: #22D3EE;
          background-color: rgba(34, 211, 238, 0.05);
        }

        /* Project card state */
        .custom-cursor-ring.project-state {
          width: 72px;
          height: 72px;
          border-color: #8B5CF6;
          background-color: rgba(139, 92, 246, 0.15);
          box-shadow: 0 0 15px rgba(139, 92, 246, 0.2);
        }

        .cursor-label-view {
          font-family: 'JetBrains Mono', monospace;
          font-size: 0.65rem;
          color: #8B5CF6;
          font-weight: 700;
          letter-spacing: 0.15em;
          animation: scalePulse 1.5s infinite alternate;
        }

        /* CTA state with arrow */
        .custom-cursor-ring.cta-state {
          width: 48px;
          height: 48px;
          border-color: #38BDF8;
          background-color: rgba(56, 189, 248, 0.1);
        }

        .cursor-arrow-svg {
          color: #38BDF8;
        }

        @keyframes scalePulse {
          0% { transform: scale(0.95); opacity: 0.8; }
          100% { transform: scale(1.05); opacity: 1; }
        }
      `}</style>
    </>
  );
};

export default CustomCursor;
