import { useState, useEffect } from 'react';

/** Number of projects to show (and load) on initial Work page load: top project + 1 */
const INITIAL_PRELOAD_COUNT = 2;

function getInitialVisibleStates(length: number): boolean[] {
  return new Array(length)
    .fill(false)
    .map((_, i) => i < INITIAL_PRELOAD_COUNT);
}

export interface UseProjectPreloadOptions {
  /** When true, nothing is preloaded until intersection observers fire */
  deferInitialPreload?: boolean;
  /** When true, every project section loads immediately (loop copy runway) */
  preloadAll?: boolean;
}

/**
 * Hook for preloading projects in sequence
 * - On load: top project + 1 are visible and loading so the feed feels instant.
 * - When a project scrolls into view, the next project is already visible/loading (infinite feel).
 */
export function useProjectPreload(
  projectRefs: React.RefObject<HTMLElement>[],
  resetTrigger: unknown = null,
  options: UseProjectPreloadOptions = {}
): boolean[] {
  const { deferInitialPreload = false, preloadAll = false } = options;

  const [visibleStates, setVisibleStates] = useState<boolean[]>(() => {
    if (preloadAll) {
      return new Array(projectRefs.length).fill(true);
    }
    return deferInitialPreload
      ? new Array(projectRefs.length).fill(false)
      : getInitialVisibleStates(projectRefs.length);
  });

  useEffect(() => {
    setVisibleStates(() => {
      const length = projectRefs.length;
      if (preloadAll) {
        return new Array(length).fill(true);
      }
      if (resetTrigger === 'work') {
        return deferInitialPreload
          ? new Array(length).fill(false)
          : getInitialVisibleStates(length);
      }
      return new Array(length).fill(false);
    });
  }, [resetTrigger, projectRefs.length, deferInitialPreload, preloadAll]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    const timeouts: ReturnType<typeof setTimeout>[] = [];

    projectRefs.forEach((ref, index) => {
      const setupObserver = () => {
        if (!ref.current) return null;

        const observer = new IntersectionObserver(
          ([entry]) => {
            if (!entry.isIntersecting) return;

            setVisibleStates((prev) => {
              const nextVisible = prev[index] ?? false;
              const nextPreload =
                index + 1 < projectRefs.length ? (prev[index + 1] ?? false) : true;
              if (nextVisible && nextPreload) return prev;

              const newStates = [...prev];
              newStates[index] = true;
              if (index + 1 < projectRefs.length) {
                newStates[index + 1] = true;
              }
              return newStates;
            });
          },
          {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px',
          }
        );

        observer.observe(ref.current);
        return observer;
      };

      const observer = setupObserver();
      if (observer) {
        observers.push(observer);
      } else {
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
      observers.forEach((observer) => observer.disconnect());
      timeouts.forEach((timeout) => clearTimeout(timeout));
    };
  }, [resetTrigger, projectRefs]);

  return visibleStates;
}
