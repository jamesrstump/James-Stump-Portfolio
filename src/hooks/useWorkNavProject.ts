import { useEffect, useState, type RefObject } from 'react';

interface UseWorkNavProjectOptions {
  enabled: boolean;
  isMobile: boolean;
  navRef: RefObject<HTMLElement | null>;
}

const PRIMARY_FEED_SELECTOR = '[data-work-feed][data-feed-copy="b"]';
const PROJECT_SECTION_SELECTOR = '[data-project-section]';
const FEED_START_EPSILON_PX = 10;
/** Section gaps in the feed — allow nearest-section match across margins */
const GAP_TOLERANCE_PX = 40;

function getProjectSections(): HTMLElement[] {
  return Array.from(document.querySelectorAll<HTMLElement>(PROJECT_SECTION_SELECTOR));
}

function getFeedStartY(): number {
  const primaryFeed = document.querySelector<HTMLElement>(PRIMARY_FEED_SELECTOR);
  return primaryFeed?.offsetTop ?? 0;
}

function detectProjectAtNav(navBottom: number): string | null {
  const viewportHeight = window.innerHeight;
  let nearestName: string | null = null;
  let nearestDistance = Infinity;

  for (const el of getProjectSections()) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > viewportHeight) continue;

    const name = el.dataset.projectName;
    if (!name) continue;

    if (navBottom >= rect.top && navBottom <= rect.bottom) {
      return name;
    }

    const distance =
      navBottom < rect.top
        ? rect.top - navBottom
        : navBottom > rect.bottom
          ? navBottom - rect.bottom
          : 0;

    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearestName = name;
    }
  }

  if (nearestName && nearestDistance <= GAP_TOLERANCE_PX) {
    return nearestName;
  }

  return null;
}

/**
 * Desktop Work nav: show the project name for whichever section sits at the
 * bottom edge of the fixed nav bar. Works across all feed copies and scroll
 * directions; only resets to "Work" at the initial feed start position.
 */
export function useWorkNavProject({ enabled, isMobile, navRef }: UseWorkNavProjectOptions) {
  const [activeProjectName, setActiveProjectName] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled || isMobile) {
      setActiveProjectName(null);
      return;
    }

    let rafId: number | null = null;
    let lastActiveProject: string | null = null;

    const update = () => {
      const navEl = navRef.current;
      if (!navEl) {
        setActiveProjectName(null);
        return;
      }

      const feedStartY = getFeedStartY();
      const atFeedStart = Math.abs(window.scrollY - feedStartY) <= FEED_START_EPSILON_PX;

      if (atFeedStart) {
        lastActiveProject = null;
        setActiveProjectName(null);
        return;
      }

      const navBottom = navEl.getBoundingClientRect().bottom;
      const projectName = detectProjectAtNav(navBottom);

      if (projectName) {
        lastActiveProject = projectName;
        setActiveProjectName(projectName);
      } else if (lastActiveProject) {
        setActiveProjectName(lastActiveProject);
      } else {
        setActiveProjectName(null);
      }
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
      setActiveProjectName(null);
    };
  }, [enabled, isMobile, navRef]);

  return { activeProjectName };
}
