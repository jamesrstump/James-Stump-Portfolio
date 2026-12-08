import { useState, useEffect, useRef } from 'react';

/**
 * Hook for scroll-based animations using Intersection Observer
 * @param resetTrigger - Optional trigger to reset visibility (e.g., when tab changes)
 * @returns Tuple of [ref, isVisible]
 */
export function useScrollAnimation<T extends HTMLElement = HTMLElement>(
  resetTrigger: unknown = null
): [React.RefObject<T>, boolean] {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<T>(null);

  // Reset visibility when resetTrigger changes (e.g., when tab changes)
  useEffect(() => {
    setIsVisible(false);
  }, [resetTrigger]);

  useEffect(() => {
    let observedEl: HTMLElement | null = null;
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

    const setupObserver = () => {
      if (ref.current) {
        observedEl = ref.current;
        observer.observe(ref.current);
        return true;
      }
      return false;
    };

    if (!setupObserver()) {
      const timeoutId = setTimeout(setupObserver, 100);
      return () => {
        clearTimeout(timeoutId);
        if (observedEl) observer.unobserve(observedEl);
      };
    }

    return () => {
      if (observedEl) observer.unobserve(observedEl);
    };
  }, [resetTrigger]);

  return [ref, isVisible];
}
