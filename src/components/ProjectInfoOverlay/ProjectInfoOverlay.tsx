import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BORDER_RADIUS, COLORS, LAYOUT, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { TRANSITIONS } from '../../constants/animations';

export type ProjectInfoOverlaySectionId = string;

const DEFAULT_BODY =
  "We are committed to providing an inclusive and welcoming environment for all members of our community. Instrument does not and shall not discriminate on the basis of race, color, religion, gender, gender expression, age, national origin, disability, marital status, sexual orientation, or military status. Our pay bands ensure compensational equity and serve as an essential benchmark for measuring the velocity of performance against monetary growth.\n\nAs an equal opportunity employer, This Place LLC values the diversity of our work force and the knowledge of our personnel. Labor Condition Applications (LCAs) for specialty occupation petitions are displayed electronically in accordance with notice requirements pursuant to U.S. Department of Labor regulations, and public access files are available pursuant to regulation.";

const PROJECT_DESCRIPTIONS: Record<string, string> = {
  'Google Gemini': `Gemini is Google's biggest bet on AI — and getting it right with consumers meant more than a product launch. We crafted the brand strategy and creative to establish Gemini's global retail presence in some of the world's most competitive environments.

Our approach was deliberate: anchor Gemini firmly to the Google master brand, then build a visual and verbal identity that makes the promise of instant, accessible AI feel intuitive and human.`,
  'Google Pixel 10a': `The Pixel 10a is Google's premium entry-level smartphone targeting everyday users seeking great value and a reliable device, rather than professional-level specs.

We worked closely with the Pixel brand team to develop the visual system for its launch in February 2026. The project delivered a fresh take on the Pixel brand that perfectly embodied their new provocative positioning.`,
  'Bowers & Wilkins': `Bowers & Wilkins is a brand built on legacy — legendary products, a storied place in audio history. But a new generation of listeners was waiting, and reaching them meant selling direct, embracing the growing importance of headphones, and building a digital presence worthy of the name.

We designed an ecommerce experience that let the brand tell both stories at once — heritage and ambition — while opening a new direct relationship with their customers.`,
  'Chromebook': `As the Chromebook brand launched premium-tier laptops, the brand and product marketing teams set out to drive reconsideration among consumers through a brand refresh.

We led a strategic program to redefine the role of their retail and web presence and redesign these environments so they deliver on consumer expectations across the shopping journey and cut through in noisy retail environments.

The project led to increases in consumer consideration and engagement across channels across key global markets that outperformed targets.`,
  Other: `This Place has shaped brand experiences for some of the world's leading companies across regions and industries.

Ahold Delhaize
Alaska Airline
Ballantine's
BBC
Big W
Boeing
Bowers & Wilkins
BP
Charlesbank
Cannondale
Coca-Cola
DFI
Google
Mandarin Oriental
Microsoft
Nike
Novo Nordisk
Polk Audio
Puma
TED
T-Mobile
Woolworths`,
};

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
    `linear-gradient(to bottom, transparent 0, black ${LAYOUT.projectOverlay.scrollFadePx}px, black calc(100% - ${LAYOUT.projectOverlay.scrollFadePx}px), transparent 100%)`;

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
    // Desktop: match Contact tab width, with 240px minimum for readability at lower breakpoints
    if (!isMobile && widthPx != null && Number.isFinite(widthPx) && widthPx > 0) {
      return `${Math.round(Math.max(LAYOUT.projectOverlay.minWidthPx, widthPx))}px`;
    }
    if (!isMobile) {
      return `${LAYOUT.projectOverlay.minWidthPx}px`;
    }
    return `${LAYOUT.projectOverlay.minWidthPx}px`;
  }, [widthPx, isMobile, mobileDimensions]);


  const body = (activeSectionLabel && PROJECT_DESCRIPTIONS[activeSectionLabel]) ?? DEFAULT_BODY;

  // Mobile: slide up from bottom; Desktop left: slide in from left; Desktop right: slide in from right
  const transform = isMobile
    ? (open ? 'translateY(0)' : `translateY(calc(100% + ${LAYOUT.projectOverlay.slideOffsetPx}px))`)
    : isDesktopLeft
      ? (open ? 'translateX(0)' : `translateX(calc(-100% - ${LAYOUT.projectOverlay.slideOffsetXPx}px))`)
      : (open ? 'translateX(0)' : `translateX(calc(100% + ${LAYOUT.projectOverlay.slideOffsetXPx}px))`);

  return (
    <aside
      ref={ref}
      aria-hidden={!open}
      style={{
        position: 'fixed',
        ...(isMobile
          ? {
              bottom: `${insetBottomPx}px`,
              left: `${LAYOUT.projectOverlay.sidePaddingPx}px`,
              right: `${LAYOUT.projectOverlay.sidePaddingPx}px`,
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
        padding: `0 ${SPACING.md}`,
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
                height: '12px',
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
            marginTop: SPACING.sm,
            marginBottom: SPACING.sm,
            whiteSpace: 'pre-wrap',
          }}
        >
          {body}
        </p>
      </div>
    </aside>
  );
});

