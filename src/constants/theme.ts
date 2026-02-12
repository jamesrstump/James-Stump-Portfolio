/**
 * Theme constants for the This Place website
 * Centralized values for colors, typography, spacing, and breakpoints
 */

// Breakpoints
export const BREAKPOINTS = {
  mobile: 768, // Mobile breakpoint in pixels
} as const;

// Colors
export const COLORS = {
  // Text colors
  text: {
    primary: '#000000',
    secondary: 'rgba(0, 0, 0, 0.6)',
    muted: '#777',
  },
  // Background colors
  background: {
    default: '#ffffff',
    nav: 'rgba(239, 237, 233, 0.6)',
    navHover: 'rgba(204, 202, 198, 0.4)',
  },
  // Logo opacity
  logoOpacity: 0.1,
  /** Adaptive cursor: light (nav-style) over dark content, dark over light content */
  cursor: {
    light: { bg: 'rgba(239, 237, 233, 0.6)', text: '#000000' },
    dark: { bg: 'rgba(43, 37, 37, 0.4)', text: '#ffffff' },
  },
} as const;

// Typography
export const TYPOGRAPHY = {
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontSize: {
    base: '14px',
  },
  fontWeight: {
    normal: '400',
    medium: '500',
  },
  letterSpacing: {
    base: '-0.1px',
  },
  lineHeight: {
    base: '1.4',
  },
} as const;

// Spacing
export const SPACING = {
  xs: '4px',
  sm: '5px',
  md: '10px',
  lg: '16px',
  xl: '24px',
  xxl: '40px',
  xxxl: '80px',
  hero: '100px',
  footer: '200px',
  /** Gap between page sections (e.g. About page) */
  sectionGap: '120px',
  /** Mobile contact dropdown panel padding */
  contactDropdown: '15px',
} as const;

// Border radius
export const BORDER_RADIUS = {
  sm: '5px',
} as const;

// Layout
export const LAYOUT = {
  nav: {
    height: '30px',
    padding: '10px',
    paddingPx: 10,
    paddingCompact: '10px 20px',
    gap: '5px',
    zIndex: 100,
  },
  mobileNav: {
    bottom: '20px',
    bottomMax: '160px',
    bottomMinPx: 20,
    /** Pixels from bottom at which nav movement starts (footer logo zone height) */
    logoHeightPx: 200,
    /** Nav position range: bottomMinPx to bottomMinPx + maxMovementPx */
    maxMovementPx: 140,
    padding: '12px 10px',
    /** Height of the nav bar in px for overlay positioning (must match actual rendered height: padding 12+12 + content ~14) */
    heightPx: 38,
    /** Gap between nav tabs and between overlays and nav bar (same value for visual consistency) */
    gapPx: 5,
    zIndex: 1000,
    contactDropdownZIndex: 999,
  },
  /** Desktop: cap scroll this many px before bottom (logo sits in overscroll-reveal zone) */
  scrollClampOffsetPx: 80,
  /** Team member photo size in px (legacy, was used for circles) */
  teamPhotoSizePx: 48,
  /** Team member rectangular frame (About page leadership) */
  teamPhotoRect: {
    widthPx: 80,
    heightPx: 100,
  },
  /** Project overlay: side padding (mobile), insets (desktop), aspect ratio */
  projectOverlay: {
    sidePaddingPx: 20,
    insetRightPx: 20,
    insetBottomPx: 10,
    /** Slide offset for mobile overlay/dropdown translateY (e.g. calc(100% + 20px)) */
    slideOffsetPx: 20,
    /** Desktop overlay slide-off offset (e.g. translateX calc(-100% - 24px)) */
    slideOffsetXPx: 24,
    minWidthPx: 240,
    /** Scroll fade mask size in px (top/bottom gradient) */
    scrollFadePx: 10,
    aspectRatio: 625 / 710,
  },
  /** Desktop Contact dropdown max height when expanded */
  contactDropdownMaxHeightPx: 60,
  content: {
    padding: '50px 10px 0 10px',
    paddingMobile: '0 10px 0 10px',
    paddingBottomMobile: '80px',
  },
  hero: {
    height: {
      mobile: '300px',
      desktop: '600px',
    },
  },
  grid: {
    gap: '10px',
    gapSmall: '5px',
    gapMedium: '16px',
    gapLarge: '24px',
  },
  footer: {
    /** Mobile footer logo section padding (top, bottom) */
    mobileLogoPadding: '48px 0 56px',
  },
} as const;

// Z-index layers
export const Z_INDEX = {
  nav: 100,
  mobileNav: 1000,
  contactDropdown: 999,
} as const;
