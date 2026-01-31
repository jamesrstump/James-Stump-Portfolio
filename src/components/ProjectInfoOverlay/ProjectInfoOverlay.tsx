import React, { useEffect, useMemo, useState } from 'react';
import { BORDER_RADIUS, COLORS, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { TRANSITIONS } from '../../constants/animations';

export type ProjectInfoOverlaySectionId = string;

const MIN_OVERLAY_WIDTH_PX = 280;

type Props = {
  open: boolean;
  widthPx: number | null;
  insetTopPx: number;
  insetRightPx: number;
  insetBottomPx: number;
  zIndex?: number;
  activeSectionId: ProjectInfoOverlaySectionId | null;
  activeSectionLabel?: string | null;
  onClose: () => void;
  isMobile?: boolean;
};

export const ProjectInfoOverlay = React.forwardRef<HTMLDivElement, Props>(function ProjectInfoOverlay(
  { open, widthPx, insetTopPx, insetRightPx, insetBottomPx, zIndex = 150, activeSectionId, activeSectionLabel, onClose, isMobile = false },
  ref
) {
  const [isCloseHovered, setIsCloseHovered] = useState(false);

  // Mobile: half of 625:710 aspect-ratio height, 20px side padding; content scrolls when it overflows
  const [mobileDimensions, setMobileDimensions] = useState<{ width: string; height: string } | null>(null);

  useEffect(() => {
    if (!isMobile) {
      setMobileDimensions(null);
      return;
    }

    const calculateDimensions = () => {
      const screenWidth = window.innerWidth;
      const availableWidth = screenWidth - 40; // 20px padding on each side
      const aspectRatio = 625 / 710;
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
    if (widthPx && Number.isFinite(widthPx) && widthPx > 0) {
      return `${Math.round(Math.max(MIN_OVERLAY_WIDTH_PX, widthPx))}px`;
    }
    // Fallback if the Contact tab isn't measurable yet (first paint).
    return `${MIN_OVERLAY_WIDTH_PX}px`;
  }, [widthPx, isMobile, mobileDimensions]);

  useEffect(() => {
    // Intentionally empty: keep component reactive for future instrumentation if needed.
  }, [open, widthPx, panelWidth, insetTopPx, insetRightPx, insetBottomPx, zIndex, activeSectionId, activeSectionLabel]);

  // Placeholder copy (same for every section for now)
  const body =
    "We are committed to providing an inclusive and welcoming environment for all members of our community. Instrument does not and shall not discriminate on the basis of race, color, religion, gender, gender expression, age, national origin, disability, marital status, sexual orientation, or military status. Our pay bands ensure compensational equity and serve as an essential benchmark for measuring the velocity of performance against monetary growth.\n\nAs an equal opportunity employer, This Place LLC values the diversity of our work force and the knowledge of our personnel. Labor Condition Applications (LCAs) for specialty occupation petitions are displayed electronically in accordance with notice requirements pursuant to U.S. Department of Labor regulations, and public access files are available pursuant to regulation.";

  // Mobile: slide up from bottom, Desktop: slide in from right
  const transform = isMobile
    ? (open ? 'translateY(0)' : 'translateY(calc(100% + 20px))')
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
          : {
              top: `${insetTopPx}px`,
              right: `${insetRightPx}px`,
              bottom: `${insetBottomPx}px`,
            }),
        width: panelWidth,
        backgroundColor: COLORS.background.nav,
        backdropFilter: 'blur(20px)',
        borderRadius: BORDER_RADIUS.sm,
        padding: SPACING.md,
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
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 0,
          flex: 1,
          overflowY: 'auto',
          overscrollBehavior: 'contain',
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
          {activeSectionLabel && (
            <div
              style={{
                fontSize: TYPOGRAPHY.fontSize.base,
                fontWeight: TYPOGRAPHY.fontWeight.normal,
                color: COLORS.text.secondary,
                letterSpacing: TYPOGRAPHY.letterSpacing.base,
                lineHeight: TYPOGRAPHY.lineHeight.base,
                opacity: 0.9,
                paddingBottom: SPACING.sm,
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
            color: COLORS.text.secondary,
            letterSpacing: TYPOGRAPHY.letterSpacing.base,
            lineHeight: TYPOGRAPHY.lineHeight.base,
            margin: 0,
            whiteSpace: 'pre-wrap',
          }}
        >
          {body}
        </p>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: SPACING.md }}>
        <button
          type="button"
          onMouseEnter={() => setIsCloseHovered(true)}
          onMouseLeave={() => setIsCloseHovered(false)}
          onClick={onClose}
          style={{
            font: 'inherit',
            backgroundColor: 'transparent',
            border: 'none',
            borderRadius: BORDER_RADIUS.sm,
            padding: `${SPACING.sm} ${SPACING.md}`,
            cursor: 'pointer',
            transition: 'color 0.3s ease',
          }}
        >
          <span
            style={{
              fontSize: TYPOGRAPHY.fontSize.base,
              fontWeight: TYPOGRAPHY.fontWeight.normal,
              color: isCloseHovered ? '#000000' : COLORS.text.secondary,
              letterSpacing: TYPOGRAPHY.letterSpacing.base,
              lineHeight: TYPOGRAPHY.lineHeight.base,
            }}
          >
            Close
          </span>
        </button>
      </div>
    </aside>
  );
});

