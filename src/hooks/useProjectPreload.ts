import { useState, useEffect, useRef } from 'react';

/** Number of projects to show (and load) on initial Work page load: top project + 1 */
const INITIAL_PRELOAD_COUNT = 2;

function getInitialVisibleStates(length: number): boolean[] {
  return new Array(length)
    .fill(false)
    .map((_, i) => i < INITIAL_PRELOAD_COUNT);
}

/**
 * Hook for preloading projects in sequence
 * - On load: top project + 1 are visible and loading so the feed feels instant.
 * - When a project scrolls into view, the next project is already visible/loading (infinite feel).
 *
 * @param projectRefs - Array of refs for each project in order
 * @param resetTrigger - e.g. activeTab; when 'work' we reset to top+1 visible, otherwise all hidden
 * @returns Array of visibility states for each project (used for display + loadImmediately)
 */
export function useProjectPreload(
  projectRefs: React.RefObject<HTMLElement>[],
  resetTrigger: unknown = null
): boolean[] {
  const [visibleStates, setVisibleStates] = useState<boolean[]>(() =>
    getInitialVisibleStates(projectRefs.length)
  );

  // On tab change: when Work is active, show top project + 1; otherwise hide all
  useEffect(() => {
    setVisibleStates(prev => {
      const length = projectRefs.length;
      if (resetTrigger === 'work') {
        return getInitialVisibleStates(length);
      }
      return new Array(length).fill(false);
    });
  }, [resetTrigger, projectRefs.length]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const timeouts: ReturnType<typeof setTimeout>[] = [];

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
