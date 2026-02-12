import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { BORDER_RADIUS, COLORS, TYPOGRAPHY } from '../../constants/theme';
import { ANIMATION_TIMINGS, ANIMATION_EASING } from '../../constants/animations';
import { getLuminanceAtPoint } from '../../utils/cursorLuminance';

const CURSOR_SIZE_PX = 12;
const WORK_ASSET_HOVER_DELAY_MS = 1000;
const CURSOR_Z_INDEX = 9999;
/** Fixed width for expanded "Learn more" pill so transition animates smoothly */
const EXPANDED_WIDTH_PX = 92;
const EXPANDED_HEIGHT_PX = 32;
/** Faster shape transition to avoid visible oval mid-animation */
const SHAPE_TRANSITION_MS = 150;
const TRANSITION_SHAPE = `width ${SHAPE_TRANSITION_MS}ms ${ANIMATION_EASING.ease}, height ${SHAPE_TRANSITION_MS}ms ${ANIMATION_EASING.ease}, border-radius ${SHAPE_TRANSITION_MS}ms ${ANIMATION_EASING.ease}, padding ${SHAPE_TRANSITION_MS}ms ${ANIMATION_EASING.ease}`;

// L < threshold → light cursor (dark areas); L ≥ threshold or null → dark cursor (light areas)
const LUMINANCE_THRESHOLD_DARK_MAX = 0.3;
const TRANSITION_VARIANT = `background-color 0.11s ease, color 0.11s ease`;

function isOverWorkAsset(clientX: number, clientY: number): boolean {
  if (typeof document === 'undefined') return false;
  const elements = document.elementsFromPoint(clientX, clientY);
  return elements.some((el) => el.closest?.('[data-tp-project-media]'));
}

export interface CustomCursorProps {
  activeTab: 'work' | 'about' | 'ai' | 'contact';
  projectInfoOpen: boolean;
}

/**
 * Custom cursor shown only when a pointing device is used (hover + pointer: fine).
 * On Work page, expands to "Learn more" rounded rect after 0.5s still over a work asset;
 * collapses when the mouse moves or when the project info overlay is open.
 * Cursor uses luminance sampling to switch between light (nav-style) and dark pill for legibility.
 */
export type CursorVariant = 'light' | 'dark';

export function CustomCursor({ activeTab, projectInfoOpen }: CustomCursorProps) {
  const [isPointerDevice, setIsPointerDevice] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [textRevealed, setTextRevealed] = useState(false);
  const [hasMoved, setHasMoved] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>('dark');
  const cursorRef = useRef<HTMLDivElement>(null);
  const xRef = useRef(0);
  const yRef = useRef(0);
  const expandTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const expandedRef = useRef(false);
  const variantRef = useRef<CursorVariant>('dark');

  // Only show custom cursor when the device has a pointing device (e.g. mouse/trackpad).
  // This includes desktop at mobile breakpoints (e.g. narrow window).
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const handler = () => setIsPointerDevice(mq.matches);
    handler();
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // When custom cursor is active, hide the native cursor site-wide. useLayoutEffect runs before
  // paint so the native cursor is never visible alongside the custom one. We inject a style
  // tag at runtime (appended to body) so it wins in cascade order; [style] selector helps
  // override inline cursor styles from React. We also set cursor directly on html/body as
  // a fallback since cursor is inherited.
  useLayoutEffect(() => {
    if (!isPointerDevice) return;
    const root = document.documentElement;
    const body = document.body;
    root.classList.add('tp-custom-cursor-active');
    body.classList.add('tp-custom-cursor-active');
    root.style.setProperty('cursor', 'none', 'important');
    body.style.setProperty('cursor', 'none', 'important');

    const style = document.createElement('style');
    style.id = 'tp-cursor-hide-native';
    style.textContent = `
      html.tp-custom-cursor-active,
      html.tp-custom-cursor-active *,
      html.tp-custom-cursor-active *::before,
      html.tp-custom-cursor-active *::after,
      html.tp-custom-cursor-active [style],
      html.tp-custom-cursor-active [style] *,
      body.tp-custom-cursor-active,
      body.tp-custom-cursor-active *,
      body.tp-custom-cursor-active *::before,
      body.tp-custom-cursor-active *::after,
      body.tp-custom-cursor-active [style],
      body.tp-custom-cursor-active [style] * {
        cursor: none !important;
      }
    `;
    body.appendChild(style);

    return () => {
      style.remove();
      root.style.removeProperty('cursor');
      body.style.removeProperty('cursor');
      root.classList.remove('tp-custom-cursor-active');
      body.classList.remove('tp-custom-cursor-active');
    };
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
      setTextRevealed(false);
    }
  }, [projectInfoOpen]);

  // Collapse on scroll so cursor stays a circle while scrolling (even if pointer is inactive)
  useEffect(() => {
    if (!isPointerDevice) return;
    const handleScroll = () => {
      if (expandTimeoutRef.current) {
        clearTimeout(expandTimeoutRef.current);
        expandTimeoutRef.current = null;
      }
      if (expandedRef.current) {
        expandedRef.current = false;
        setExpanded(false);
        setTextRevealed(false);
      }
    };
    document.addEventListener('scroll', handleScroll, { passive: true, capture: true });
    return () => document.removeEventListener('scroll', handleScroll, { capture: true });
  }, [isPointerDevice]);

  // Fade in "Learn more" text in sync with box expansion (starts at 0% opacity, transitions to 100%)
  useEffect(() => {
    if (expanded) {
      const raf = requestAnimationFrame(() => setTextRevealed(true));
      return () => cancelAnimationFrame(raf);
    }
    setTextRevealed(false);
  }, [expanded]);

  // Pointer move: update position; sample luminance for variant (circle + pill); expand timer for work assets
  useEffect(() => {
    if (!isPointerDevice) return;

    const handlePointerMove = (e: PointerEvent) => {
      const { clientX, clientY } = e;
      xRef.current = clientX;
      yRef.current = clientY;
      setHasMoved(true);

      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
      }

      // Sample luminance on every move so circle and pill both use explicit light/dark variant
      const L = getLuminanceAtPoint(clientX, clientY);
      const forceLight =
        typeof document !== 'undefined' &&
        document.elementsFromPoint(clientX, clientY).some((el) => el.closest?.('[data-tp-cursor-force-light]'));
      const next: CursorVariant = forceLight
        ? 'light'
        : L === null
          ? 'dark'
          : L < LUMINANCE_THRESHOLD_DARK_MAX
            ? 'light'
            : 'dark';
      if (next !== variantRef.current) {
        variantRef.current = next;
        setVariant(next);
      }

      if (expandTimeoutRef.current) {
        clearTimeout(expandTimeoutRef.current);
        expandTimeoutRef.current = null;
      }
      if (expandedRef.current) {
        expandedRef.current = false;
        setExpanded(false);
        setTextRevealed(false);
      }

      if (activeTab === 'work' && !projectInfoOpen && isOverWorkAsset(clientX, clientY)) {
        expandTimeoutRef.current = setTimeout(() => {
          expandedRef.current = true;
          setExpanded(true);
          // Variant already kept up by pointermove; no extra sample needed here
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

  // Circle and pill both use explicit light/dark variant (no blend mode)
  const cursorColors = COLORS.cursor[variant];
  const baseStyles: React.CSSProperties = {
    backgroundColor: cursorColors.bg,
    color: cursorColors.text,
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    fontFamily: TYPOGRAPHY.fontFamily,
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    letterSpacing: TYPOGRAPHY.letterSpacing.base,
    lineHeight: TYPOGRAPHY.lineHeight.base,
    transition: `${TRANSITION_SHAPE}, ${TRANSITION_VARIANT}`,
  };

  return (
    <div
      ref={cursorRef}
      aria-hidden
      data-tp-cursor
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        width: expanded ? EXPANDED_WIDTH_PX : CURSOR_SIZE_PX,
        height: expanded ? EXPANDED_HEIGHT_PX : CURSOR_SIZE_PX,
        padding: 0,
        borderRadius: expanded ? BORDER_RADIUS.sm : '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: CURSOR_Z_INDEX,
        willChange: 'transform',
        opacity: hasMoved ? 1 : 0,
        ...baseStyles,
      }}
    >
      {expanded ? (
        <span
          style={{
            whiteSpace: 'nowrap',
            opacity: textRevealed ? 1 : 0,
            transition: `opacity ${SHAPE_TRANSITION_MS}ms ${ANIMATION_EASING.ease}`,
          }}
        >
          Learn more
        </span>
      ) : null}
    </div>
  );
}
