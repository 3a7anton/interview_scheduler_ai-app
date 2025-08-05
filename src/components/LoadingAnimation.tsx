import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import './LoadingAnimation.css';

export function LoadingAnimation() {
  const [isLoading, setIsLoading] = useState(true);
  const loaderRef = useRef<HTMLDivElement>(null);
  const dotsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Animate loading dots
    const tl = gsap.timeline({ repeat: -1 });
    
    dotsRef.current.forEach((dot, index) => {
      tl.to(dot, {
        y: -20,
        duration: 0.4,
        ease: 'power2.out',
      }, index * 0.1)
      .to(dot, {
        y: 0,
        duration: 0.4,
        ease: 'power2.in',
      }, index * 0.1 + 0.4);
    });

    // Hide loading screen after 2 seconds
    const timer = setTimeout(() => {
      gsap.to(loaderRef.current, {
        opacity: 0,
        scale: 0.8,
        duration: 0.8,
        ease: 'power2.out',
        onComplete: () => {
          setIsLoading(false);
        },
      });
    }, 2000);

    return () => {
      clearTimeout(timer);
      tl.kill();
    };
  }, []);

  if (!isLoading) return null;

  return (
    <div
      ref={loaderRef}
      className="loading-animation"
    >
      <div className="loading-animation__content">
        <div className="loading-animation__header">
          <div className="loading-animation__logo"></div>
          <h1 className="loading-animation__title">Interview Scheduler Pro</h1>
        </div>
        
        <div className="loading-animation__dots">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              ref={(el) => {
                if (el) dotsRef.current[index] = el;
              }}
              className="loading-animation__dot"
            ></div>
          ))}
        </div>
        
        <p className="loading-animation__message">Loading amazing features...</p>
      </div>
    </div>
  );
}

export default LoadingAnimation;
