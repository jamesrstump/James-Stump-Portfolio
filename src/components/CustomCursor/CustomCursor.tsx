import React, { useEffect, useRef, useState } from 'react';
import { BORDER_RADIUS, COLORS, TYPOGRAPHY, SPACING } from '../../constants/theme';
import { ANIMATION_TIMINGS, ANIMATION_EASING } from '../../constants/animations';

const CURSOR_SIZE_PX = 12;
const WORK_ASSET_HOVER_DELAY_MS = 500;
const CURSOR_Z_INDEX = 9999;
/** Fixed width for expanded "Learn more" pill so transition animates smoothly */
const EXPANDED_WIDTH_PX = 92;
const EXPANDED_HEIGHT_PX = 32;
/** Only transition expand/collapse shape – never transform (position must be instant) */
const TRANSITION_SHAPE = `width ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}, height ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}, border-radius ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}, padding ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`;

function isOverWorkAsset(clientX: number, clientY: number): boolean {
  if (typeof document === 'undefined') return false;
  const elements = document.elementsFromPoint(clientX, clientY);
  return elements.some((el) => el.closest?.('[data-tp-project-media]'));
}

export interface CustomCursorProps {
  activeTab: 'work' | 'about' | 'contact';
  projectInfoOpen: boolean;
}

/**
 * Custom cursor shown only when a pointing device is used (hover + pointer: fine).
 * On Work page, expands to "Learn more" rounded rect after 0.5s still over a work asset;
 * collapses when the mouse moves or when the project info overlay is open.
 */
export function CustomCursor({ activeTab, projectInfoOpen }: CustomCursorProps) {
  const [isPointerDevice, setIsPointerDevice] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(0);
  const yRef = useRef(0);
  const expandTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const expandedRef = useRef(false);

  // Only show custom cursor when the device has a pointing device (e.g. mouse/trackpad).
  // This includes desktop at mobile breakpoints (e.g. narrow window).
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const handler = () => setIsPointerDevice(mq.matches);
    handler();
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // When custom cursor is active, hide the native cursor site-wide
  useEffect(() => {
    if (!isPointerDevice) return;
    document.body.classList.add('tp-custom-cursor-active');
    return () => document.body.classList.remove('tp-custom-cursor-active');
  }, [isPointerDevice]);

  // Collapse when overlay opens; clear any pending expand timeout
  useEffect(() => {
    if (projectInfoOpen) {
      if (expandTimeoutRef.current) {
        clearTimeout(expandTimeoutRef.current);
        expandTimeoutRef.current = null;
      }
      expandedRef.current = false;
      setExpanded(false);
    }
  }, [projectInfoOpen]);

  // Pointer move: update position, collapse on movement, and optionally start 0.5s expand timer over work assets
  useEffect(() => {
    if (!isPointerDevice) return;

    const handlePointerMove = (e: PointerEvent) => {
      xRef.current = e.clientX;
      yRef.current = e.clientY;
      setHasMoved(true);

      // Update position directly – no transition on transform so cursor follows pointer instantly.
      // translate3d() promotes to GPU compositor for minimal latency.
      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0) translate(-50%, -50%)`;
      }

      if (expandTimeoutRef.current) {
        clearTimeout(expandTimeoutRef.current);
        expandTimeoutRef.current = null;
      }
      // Only call setExpanded when actually collapsing to avoid React work on every move
      if (expandedRef.current) {
        expandedRef.current = false;
        setExpanded(false);
      }

      if (activeTab === 'work' && !projectInfoOpen && isOverWorkAsset(e.clientX, e.clientY)) {
        expandTimeoutRef.current = setTimeout(() => {
          expandedRef.current = true;
          setExpanded(true);
        }, WORK_ASSET_HOVER_DELAY_MS);
      }
    };

    document.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      document.removeEventListener('pointermove', handlePointerMove);
      if (expandTimeoutRef.current) {
        clearTimeout(expandTimeoutRef.current);
        expandTimeoutRef.current = null;
      }
    };
  }, [isPointerDevice, activeTab, projectInfoOpen]);

  if (!isPointerDevice) return null;

  const navLikeStyles: React.CSSProperties = {
    backgroundColor: COLORS.background.nav,
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    fontFamily: TYPOGRAPHY.fontFamily,
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    color: COLORS.text.secondary,
    letterSpacing: TYPOGRAPHY.letterSpacing.base,
    lineHeight: TYPOGRAPHY.lineHeight.base,
  };

  return (
    <div
      ref={cursorRef}
      aria-hidden
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        width: expanded ? EXPANDED_WIDTH_PX : CURSOR_SIZE_PX,
        height: expanded ? EXPANDED_HEIGHT_PX : CURSOR_SIZE_PX,
        padding: expanded ? `0 ${SPACING.md}` : 0,
        borderRadius: expanded ? BORDER_RADIUS.sm : '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: CURSOR_Z_INDEX,
        willChange: 'transform',
        transition: TRANSITION_SHAPE,
        opacity: hasMoved ? 1 : 0,
        ...navLikeStyles,
      }}
    >
      {expanded ? <span style={{ whiteSpace: 'nowrap' }}>Learn more</span> : null}
    </div>
  );
}
