import { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import './ScrollIndicator.css';

export function ScrollIndicator() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = scrollPx / winHeightPx;
      setScrollProgress(scrolled);
    };

    const handleScroll = () => {
      requestAnimationFrame(updateScrollProgress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    gsap.to('.scroll-indicator__bar', {
      width: `${scrollProgress * 100}%`,
      duration: 0.1,
      ease: 'none',
    });
  }, [scrollProgress]);

  return (
    <div className="scroll-indicator">
      <div 
        className="scroll-indicator__bar"
        style={{ width: '0%' }}
      />
    </div>
  );
}

export default ScrollIndicator;
