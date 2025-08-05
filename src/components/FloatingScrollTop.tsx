import { useEffect, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { gsap } from 'gsap';
import './FloatingScrollTop.css';

export function FloatingScrollTop() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const button = buttonRef.current;
    if (!button) return;

    const handleScroll = () => {
      const scrolled = window.scrollY;
      
      if (scrolled > 300) {
        gsap.to(button, {
          opacity: 1,
          scale: 1,
          duration: 0.3,
          ease: 'back.out(1.7)',
        });
      } else {
        gsap.to(button, {
          opacity: 0,
          scale: 0.8,
          duration: 0.3,
          ease: 'power2.out',
        });
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleHover = (isEntering: boolean) => {
    gsap.to(buttonRef.current, {
      scale: isEntering ? 1.1 : 1,
      rotate: isEntering ? 360 : 0,
      duration: 0.3,
      ease: 'power2.out',
    });
  };

  return (
    <button
      ref={buttonRef}
      onClick={scrollToTop}
      onMouseEnter={() => handleHover(true)}
      onMouseLeave={() => handleHover(false)}
      className="floating-scroll-top"
      style={{ transform: 'scale(0.8)' }}
      aria-label="Scroll to top"
    >
      <ArrowUp className="floating-scroll-top__icon" />
    </button>
  );
}

export default FloatingScrollTop;
