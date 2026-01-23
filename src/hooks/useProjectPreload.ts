import { useState, useEffect, useRef } from 'react';

/**
 * Hook for preloading projects in sequence
 * When one project becomes visible, the next one is immediately made visible (no animation)
 * Creates an infinite feed effect where projects are already loaded before scrolling to them
 * 
 * @param projectRefs - Array of refs for each project in order
 * @param resetTrigger - Optional trigger to reset visibility (e.g., when tab changes)
 * @returns Array of visibility states for each project
 */
export function useProjectPreload(
  projectRefs: React.RefObject<HTMLElement>[],
  resetTrigger: unknown = null
): boolean[] {
  const [visibleStates, setVisibleStates] = useState<boolean[]>(
    new Array(projectRefs.length).fill(false)
  );

  // Reset all visibility when resetTrigger changes
  useEffect(() => {
    setVisibleStates(new Array(projectRefs.length).fill(false));
  }, [resetTrigger, projectRefs.length]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const timeouts: NodeJS.Timeout[] = [];

    // Set up observers for each project ref
    projectRefs.forEach((ref, index) => {
      const setupObserver = () => {
        if (!ref.current) return null;

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              // When this project becomes visible, make it and the next project visible
              setVisibleStates(prev => {
                const newStates = [...prev];
                // Make current project visible
                newStates[index] = true;
                // Preload next project (if exists) - make it visible immediately
                if (index + 1 < projectRefs.length) {
                  newStates[index + 1] = true;
                }
                return newStates;
              });
            }
          },
          {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
          }
        );

        observer.observe(ref.current);
        return observer;
      };

      // Try to set up observer immediately
      const observer = setupObserver();
      if (observer) {
        observers.push(observer);
      } else {
        // If ref not ready, try again after a short delay
        const timeoutId = setTimeout(() => {
          const delayedObserver = setupObserver();
          if (delayedObserver) {
            observers.push(delayedObserver);
          }
        }, 100);
        timeouts.push(timeoutId);
      }
    });

    return () => {
      observers.forEach(observer => observer.disconnect());
      timeouts.forEach(timeout => clearTimeout(timeout));
    };
  }, [resetTrigger, projectRefs]);

  return visibleStates;
}
