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
    paddingCompact: '10px 20px',
    gap: '5px',
    zIndex: 100,
  },
  mobileNav: {
    bottom: '20px',
    bottomMax: '160px',
    padding: '12px 10px',
    /** Height of the nav bar in px for overlay positioning (must clear actual rendered height: padding + line-height) */
    heightPx: 44,
    /** Gap between nav tabs and between overlays and nav bar (same value for visual consistency) */
    gapPx: 5,
    zIndex: 1000,
    contactDropdownZIndex: 999,
  },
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
} as const;

// Z-index layers
export const Z_INDEX = {
  nav: 100,
  mobileNav: 1000,
  contactDropdown: 999,
} as const;
