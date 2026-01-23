import { useState, useEffect, useRef } from 'react';

/**
 * Hook for scroll-based animations using Intersection Observer
 * @param resetTrigger - Optional trigger to reset visibility (e.g., when tab changes)
 * @returns Tuple of [ref, isVisible]
 */
export function useScrollAnimation(resetTrigger: unknown = null): [React.RefObject<HTMLElement>, boolean] {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLElement>(null);

  // Reset visibility when resetTrigger changes (e.g., when tab changes)
  useEffect(() => {
    setIsVisible(false);
  }, [resetTrigger]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [resetTrigger]);

  return [ref, isVisible];
}
