import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BORDER_RADIUS, COLORS, LAYOUT, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { TRANSITIONS } from '../../constants/animations';

export type ProjectInfoOverlaySectionId = string;

const MIN_OVERLAY_WIDTH_PX = 280;
/** Desktop: fixed width when positioned on left (no longer tied to contact tab) */
const DESKTOP_OVERLAY_WIDTH_PX = 360;

type Props = {
  open: boolean;
  widthPx: number | null;
  insetTopPx: number;
  insetRightPx?: number;
  insetLeftPx?: number;
  insetBottomPx: number;
  zIndex?: number;
  activeSectionId: ProjectInfoOverlaySectionId | null;
  activeSectionLabel?: string | null;
  onClose: () => void;
  isMobile?: boolean;
};

export const ProjectInfoOverlay = React.forwardRef<HTMLDivElement, Props>(function ProjectInfoOverlay(
  { open, widthPx, insetTopPx, insetRightPx, insetLeftPx, insetBottomPx, zIndex = 150, activeSectionId, activeSectionLabel, onClose, isMobile = false },
  ref
) {
  const isDesktopLeft = !isMobile && insetLeftPx != null;
  // Track scroll position on pointer down so we only close on tap/click, not when user was scrolling
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const scrollTopOnPointerDown = useRef<number>(0);
  const SCROLL_DELTA_THRESHOLD_PX = 3;

  // 10px fade at top/bottom so scrolling text softens at edges (both mobile and desktop)
  const scrollFadeMask =
    'linear-gradient(to bottom, transparent 0, black 10px, black calc(100% - 10px), transparent 100%)';

  // Mobile: half of 625:710 aspect-ratio height, 20px side padding; content scrolls when it overflows
  const [mobileDimensions, setMobileDimensions] = useState<{ width: string; height: string } | null>(null);

  useEffect(() => {
    if (!isMobile) {
      setMobileDimensions(null);
      return;
    }

    const calculateDimensions = () => {
      const screenWidth = window.innerWidth;
      const sidePadding = LAYOUT.projectOverlay.sidePaddingPx * 2;
      const availableWidth = screenWidth - sidePadding;
      const aspectRatio = LAYOUT.projectOverlay.aspectRatio;
      const fullHeight = availableWidth / aspectRatio;
      const height = fullHeight / 2; // half of current height
      setMobileDimensions({
        width: `${availableWidth}px`,
        height: `${height}px`,
      });
    };

    calculateDimensions();
    window.addEventListener('resize', calculateDimensions);
    return () => window.removeEventListener('resize', calculateDimensions);
  }, [isMobile]);

  const panelWidth = useMemo(() => {
    if (isMobile && mobileDimensions) {
      return mobileDimensions.width;
    }
    // Desktop: fixed width (e.g. left-side overlay no longer matches contact tab)
    if (!isMobile) {
      return `${DESKTOP_OVERLAY_WIDTH_PX}px`;
    }
    if (widthPx && Number.isFinite(widthPx) && widthPx > 0) {
      return `${Math.round(Math.max(MIN_OVERLAY_WIDTH_PX, widthPx))}px`;
    }
    return `${MIN_OVERLAY_WIDTH_PX}px`;
  }, [widthPx, isMobile, mobileDimensions]);


  // Placeholder copy (same for every section for now)
  const body =
    "We are committed to providing an inclusive and welcoming environment for all members of our community. Instrument does not and shall not discriminate on the basis of race, color, religion, gender, gender expression, age, national origin, disability, marital status, sexual orientation, or military status. Our pay bands ensure compensational equity and serve as an essential benchmark for measuring the velocity of performance against monetary growth.\n\nAs an equal opportunity employer, This Place LLC values the diversity of our work force and the knowledge of our personnel. Labor Condition Applications (LCAs) for specialty occupation petitions are displayed electronically in accordance with notice requirements pursuant to U.S. Department of Labor regulations, and public access files are available pursuant to regulation.";

  // Mobile: slide up from bottom; Desktop left: slide in from left; Desktop right: slide in from right
  const transform = isMobile
    ? (open ? 'translateY(0)' : 'translateY(calc(100% + 20px))')
    : isDesktopLeft
      ? (open ? 'translateX(0)' : 'translateX(calc(-100% - 24px))')
      : (open ? 'translateX(0)' : 'translateX(calc(100% + 24px))');

  return (
    <aside
      ref={ref}
      aria-hidden={!open}
      style={{
        position: 'fixed',
        ...(isMobile
          ? {
              bottom: `${insetBottomPx}px`,
              left: '20px',
              right: '20px',
              height: mobileDimensions?.height || 'auto',
            }
          : isDesktopLeft
            ? {
                top: `${insetTopPx}px`,
                left: `${insetLeftPx}px`,
                bottom: `${insetBottomPx}px`,
              }
            : {
                top: `${insetTopPx}px`,
                right: `${insetRightPx ?? 0}px`,
                bottom: `${insetBottomPx}px`,
              }),
        width: panelWidth,
        backgroundColor: COLORS.background.nav,
        backdropFilter: 'blur(20px)',
        borderRadius: BORDER_RADIUS.sm,
        paddingTop: 0,
        paddingBottom: 0,
        paddingLeft: SPACING.md,
        paddingRight: SPACING.md,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        zIndex,
        transform,
        opacity: open ? 1 : 0,
        pointerEvents: open ? 'auto' : 'none',
        // Only animate transform and opacity (for open/close). Width, top, right update instantly.
        transition: TRANSITIONS.fadeInFast,
      }}
    >
      <div
        ref={scrollContainerRef}
        role="button"
        tabIndex={0}
        aria-label="Tap or click to close"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          overscrollBehavior: 'contain',
          // Subtle 10px fade at top/bottom so scrolling text doesn't feel harsh
          maskImage: scrollFadeMask,
          WebkitMaskImage: scrollFadeMask,
          // Mobile: hide scrollbar so text appears to flow off and get cut off
          ...(isMobile && {
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            paddingBottom: 0,
          }),
        }}
        className={isMobile ? 'project-info-overlay-mobile-scroll' : undefined}
        onPointerDown={() => {
          if (scrollContainerRef.current) scrollTopOnPointerDown.current = scrollContainerRef.current.scrollTop;
        }}
        onClick={() => {
          if (!scrollContainerRef.current) return;
          const delta = Math.abs(scrollContainerRef.current.scrollTop - scrollTopOnPointerDown.current);
          if (delta <= SCROLL_DELTA_THRESHOLD_PX) onClose();
        }}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onClose();
          }
        }}
        onWheel={(e) => {
          // Allow the page to keep scrolling "through" the overlay when the overlay hits bounds.
          const target = e.currentTarget;
          const atTop = target.scrollTop <= 0;
          const atBottom = target.scrollTop + target.clientHeight >= target.scrollHeight - 1;
          if ((e.deltaY < 0 && atTop) || (e.deltaY > 0 && atBottom)) {
            window.scrollBy({ top: e.deltaY, left: 0, behavior: 'auto' });
          }
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: SPACING.xs }}>
          {isMobile && activeSectionLabel && (
            <div
              style={{
                fontSize: TYPOGRAPHY.fontSize.base,
                fontWeight: TYPOGRAPHY.fontWeight.normal,
                color: COLORS.text.secondary,
                letterSpacing: TYPOGRAPHY.letterSpacing.base,
                lineHeight: TYPOGRAPHY.lineHeight.base,
                opacity: 0.9,
                paddingBottom: SPACING.sm,
                marginTop: SPACING.md,
                marginBottom: 0,
              }}
            >
              {activeSectionLabel}
            </div>
          )}
        </div>

        <p
          style={{
            fontSize: TYPOGRAPHY.fontSize.base,
            fontWeight: TYPOGRAPHY.fontWeight.normal,
            color: 'rgba(0, 0, 0, 0.8)',
            letterSpacing: TYPOGRAPHY.letterSpacing.base,
            lineHeight: TYPOGRAPHY.lineHeight.base,
            margin: 0,
            marginTop: SPACING.md,
            marginBottom: SPACING.md,
            whiteSpace: 'pre-wrap',
          }}
        >
          {body}
        </p>
      </div>
    </aside>
  );
});

