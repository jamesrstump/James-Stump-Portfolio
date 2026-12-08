/**
 * Theme constants — dark mode palette aligned with portorocha.com
 * Centralized values for colors, typography, spacing, and breakpoints
 */

// Breakpoints
export const BREAKPOINTS = {
  mobile: 768, // Mobile breakpoint in pixels
} as const;

// Colors (Porto Rocha: #000 page, #1a1a1a surfaces, #fff / #999 text)
export const COLORS = {
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.6)',
  },
  background: {
    default: '#000000',
    nav: '#1a1a1a',
    /** White at 3% opacity, layered on the existing nav or client-tile surface */
    hoverOverlay: 'rgba(255, 255, 255, 0.03)',
  },
} as const;

// Typography
export const TYPOGRAPHY = {
  /** Keep in sync with the font-family on html, body in index.html */
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  fontSize: {
    base: '14px',
  },
  fontWeight: {
    normal: '400',
  },
  letterSpacing: {
    base: '-0.1px',
  },
} as const;

// Spacing
export const SPACING = {
  sm: '5px',
  md: '10px',
  /** Gap between page sections (e.g. About page) */
  sectionGap: '60px',
  /** Desktop About page: space between nav tab bottom and content start */
  aboutContentBelowNavPx: 80,
} as const;

// Border radius
export const BORDER_RADIUS = {
  sm: '5px',
} as const;

// Layout
export const LAYOUT = {
  nav: {
    height: '40px',
    /** Half of nav height — fully rounds outer end caps of first/last tabs */
    outerRadius: '20px',
    /** Desktop nav: 10px vertical, 20px horizontal on Home and About */
    padding: '10px 20px',
    /** Desktop nav horizontal inset from the viewport edges (px) */
    paddingPx: 20,
    gap: '10px',
    zIndex: 100,
    /** Extra inset for tab labels (Work, About) from the left edge */
    labelInsetLeft: '12px',
  },
  mobileNav: {
    /** Fixed offset from the viewport bottom. Same inset as the about page sides. */
    bottom: '20px',
    /** Extra inset past the content edges so the bar is not flush with the media. */
    sideInsetExtraPx: 10,
    padding: '0 10px',
    /** Gap between nav tabs and between overlays and nav bar (same value for visual consistency) */
    gapPx: 10,
  },
  /** Mobile work-feed side inset */
  projectOverlay: {
    sidePaddingPx: 20,
  },
  content: {
    /** Desktop page inset. The nav stays 20px so it sits inside the media. */
    sideInsetPx: 10,
    paddingBottomMobile: '80px',
  },
  grid: {
    gap: '10px',
  },
} as const;
