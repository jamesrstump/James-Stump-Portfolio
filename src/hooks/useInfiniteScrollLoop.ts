import { useEffect, useRef, type RefObject } from 'react';

interface UseInfiniteScrollLoopOptions {
  enabled: boolean;
  segmentRef: RefObject<HTMLElement | null>;
  scrollStartRef: RefObject<HTMLElement | null>;
  loopSegmentRef?: RefObject<HTMLElement | null>;
}

function applyScrollTop(y: number) {
  if (!Number.isFinite(y) || y < 0) return;
  window.scrollTo({ top: y, left: 0, behavior: 'auto' });
}

/**
 * Bi-directional infinite scroll: [buffer A][primary B][loop C], starting at top of B.
 */
export function useInfiniteScrollLoop({
  enabled,
  segmentRef,
  scrollStartRef,
  loopSegmentRef,
}: UseInfiniteScrollLoopOptions) {
  const segmentHeightRef = useRef(0);
  const feedStartYRef = useRef(0);
  const isAdjustingRef = useRef(false);
  const hasInitializedScrollRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      hasInitializedScrollRef.current = false;
      return;
    }

    const readFeedStartY = () => {
      const primaryEl = scrollStartRef.current;
      if (primaryEl) {
        feedStartYRef.current = primaryEl.offsetTop;
      }
    };

    const measureSegmentHeight = () => {
      const bufferEl = segmentRef.current;
      const primaryEl = scrollStartRef.current;
      const loopEl = loopSegmentRef?.current;
      const bufferHeight = bufferEl?.scrollHeight ?? 0;
      const primaryHeight = primaryEl?.scrollHeight ?? 0;
      const loopHeight = loopEl?.scrollHeight ?? 0;
      const nextHeight = Math.max(bufferHeight, primaryHeight, loopHeight);
      if (nextHeight > 0) {
        segmentHeightRef.current = nextHeight;
      }
    };

    const isReadyToInit = () => {
      readFeedStartY();
      measureSegmentHeight();
      return feedStartYRef.current > 0 && segmentHeightRef.current > 0;
    };

    const getMaxScroll = () => {
      const docHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
      );
      return Math.max(0, docHeight - window.innerHeight);
    };

    const mapLoopPosition = (scrollY: number): number => {
      const segmentHeight = segmentHeightRef.current;
      const feedStartY = feedStartYRef.current;
      if (segmentHeight <= 0 || feedStartY <= 0) return scrollY;

      let y = scrollY;
      const loopThreshold = feedStartY + segmentHeight;

      // Past top of document — scroll into buffer copy above primary.
      while (y < 0) {
        y = feedStartY + y;
      }

      // Past end of primary — subtract one segment once copy C is showing.
      // Native scroll runs through copy C first (Olympics → Gemini transition),
      // then teleports to the equivalent position in primary at the segment edge.
      while (y >= loopThreshold) {
        y -= segmentHeight;
      }

      return y;
    };

    const scrollToFeedStart = () => {
      if (!isReadyToInit()) return false;
      applyScrollTop(feedStartYRef.current);
      hasInitializedScrollRef.current = true;
      return true;
    };

    const tryInitialize = () => {
      if (hasInitializedScrollRef.current) return;
      scrollToFeedStart();
    };

    tryInitialize();
    const initRaf = requestAnimationFrame(tryInitialize);
    const initTimer = setTimeout(tryInitialize, 150);
    const initTimerLate = setTimeout(tryInitialize, 500);
    const initTimerFinal = setTimeout(tryInitialize, 1200);

    let resizeObserver: ResizeObserver | null = null;
    const bufferEl = segmentRef.current;
    if (bufferEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        if (!hasInitializedScrollRef.current) {
          tryInitialize();
        } else {
          measureSegmentHeight();
        }
      });
      resizeObserver.observe(bufferEl);
      if (scrollStartRef.current) {
        resizeObserver.observe(scrollStartRef.current);
      }
      if (loopSegmentRef?.current) {
        resizeObserver.observe(loopSegmentRef.current);
      }
    }

    const handleResize = () => {
      if (!hasInitializedScrollRef.current) {
        tryInitialize();
        return;
      }
      measureSegmentHeight();
      readFeedStartY();
    };

    window.addEventListener('resize', handleResize);

    const commitScroll = (nextY: number) => {
      if (!Number.isFinite(nextY) || nextY < 0 || nextY === window.scrollY) return;
      isAdjustingRef.current = true;
      applyScrollTop(nextY);
      requestAnimationFrame(() => {
        isAdjustingRef.current = false;
      });
    };

    const handleScroll = () => {
      if (!hasInitializedScrollRef.current || isAdjustingRef.current) return;
      readFeedStartY();
      commitScroll(mapLoopPosition(window.scrollY));
    };

    const handleBoundaryInput = (deltaY: number) => {
      if (!hasInitializedScrollRef.current || isAdjustingRef.current) return false;

      readFeedStartY();
      const segmentHeight = segmentHeightRef.current;
      const feedStartY = feedStartYRef.current;
      if (segmentHeight <= 0 || feedStartY <= 0) return false;

      const y = window.scrollY;
      const maxScroll = getMaxScroll();

      const atTop = y <= 1 && deltaY < 0;
      const atBottom = y >= maxScroll - 1 && deltaY > 0;
      if (!atTop && !atBottom) return false;

      const nextY = mapLoopPosition(y + deltaY);
      if (nextY === y) return false;

      commitScroll(nextY);
      return true;
    };

    const handleWheel = (e: WheelEvent) => {
      if (handleBoundaryInput(e.deltaY)) {
        e.preventDefault();
      }
    };

    let touchLastY: number | null = null;

    const handleTouchStart = (e: TouchEvent) => {
      touchLastY = e.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = () => {
      touchLastY = null;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchLastY === null) return;
      const clientY = e.touches[0]?.clientY;
      if (clientY === undefined) return;

      const deltaY = touchLastY - clientY;
      touchLastY = clientY;
      if (deltaY === 0) return;

      if (handleBoundaryInput(deltaY)) {
        e.preventDefault();
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('touchstart', handleTouchStart, { passive: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: false });
    window.addEventListener('touchend', handleTouchEnd, { passive: true });
    window.addEventListener('touchcancel', handleTouchEnd, { passive: true });

    return () => {
      cancelAnimationFrame(initRaf);
      clearTimeout(initTimer);
      clearTimeout(initTimerLate);
      clearTimeout(initTimerFinal);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, [enabled, segmentRef, scrollStartRef, loopSegmentRef]);
}
