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
  if (Math.abs(window.scrollY - y) > 1) {
    document.documentElement.scrollTop = y;
    document.body.scrollTop = y;
  }
}

function documentTop(el: HTMLElement): number {
  return el.getBoundingClientRect().top + window.scrollY;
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
  const userMovedRef = useRef(false);
  const pointerDownRef = useRef(false);

  useEffect(() => {
    if (!enabled) {
      hasInitializedScrollRef.current = false;
      userMovedRef.current = false;
      return;
    }

    const readFeedStartY = () => {
      const primaryEl = scrollStartRef.current;
      if (!primaryEl) return;
      const top = documentTop(primaryEl);
      if (Number.isFinite(top) && top > 0) {
        feedStartYRef.current = top;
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

    const pinToFeedStart = () => {
      if (userMovedRef.current) return false;
      if (!isReadyToInit()) return false;
      const target = feedStartYRef.current;
      hasInitializedScrollRef.current = true;
      if (Math.abs(window.scrollY - target) > 1) {
        applyScrollTop(target);
      }
      return true;
    };

    const refreshMeasurements = () => {
      const previousStart = feedStartYRef.current;
      readFeedStartY();
      measureSegmentHeight();
      if (!hasInitializedScrollRef.current) {
        pinToFeedStart();
        return;
      }
      const stillAtPinnedStart = Math.abs(window.scrollY - previousStart) <= 2;
      if (!userMovedRef.current && stillAtPinnedStart) {
        pinToFeedStart();
      }
    };

    pinToFeedStart();
    const initRaf = requestAnimationFrame(pinToFeedStart);
    const initTimer = setTimeout(pinToFeedStart, 150);
    const initTimerLate = setTimeout(pinToFeedStart, 500);
    const initTimerFinal = setTimeout(pinToFeedStart, 1200);

    let resizeObserver: ResizeObserver | null = null;
    const bufferEl = segmentRef.current;
    if (bufferEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        refreshMeasurements();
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
      refreshMeasurements();
    };

    const markUserMoved = () => {
      userMovedRef.current = true;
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
      if (isAdjustingRef.current) return;
      if (!userMovedRef.current) {
        if (pointerDownRef.current) {
          userMovedRef.current = true;
        } else {
          pinToFeedStart();
          return;
        }
      }
      if (!hasInitializedScrollRef.current) return;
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
      if (e.deltaY !== 0) markUserMoved();
      if (handleBoundaryInput(e.deltaY)) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(e.key)) {
        markUserMoved();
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

      markUserMoved();
      if (handleBoundaryInput(deltaY)) {
        e.preventDefault();
      }
    };

    const handlePointerDown = () => {
      pointerDownRef.current = true;
    };
    const handlePointerUp = () => {
      pointerDownRef.current = false;
    };
    const handlePageShow = () => {
      if (!userMovedRef.current) pinToFeedStart();
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: false });
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointercancel', handlePointerUp, { passive: true });
    window.addEventListener('pageshow', handlePageShow);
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
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
      window.removeEventListener('pageshow', handlePageShow);
      window.removeEventListener('touchstart', handleTouchStart);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleTouchEnd);
      window.removeEventListener('touchcancel', handleTouchEnd);
      window.removeEventListener('resize', handleResize);
      resizeObserver?.disconnect();
    };
  }, [enabled, segmentRef, scrollStartRef, loopSegmentRef]);
}
