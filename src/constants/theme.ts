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
  // Text colors
  text: {
    primary: '#ffffff',
    secondary: 'rgba(255, 255, 255, 0.6)',
    muted: '#999999',
    body: 'rgba(255, 255, 255, 0.85)',
    emphasis: '#808080',
  },
  // Background colors
  background: {
    default: '#000000',
    elevated: '#1a1a1a',
    nav: '#1a1a1a',
    /** White at 3% opacity, layered on the existing nav or client-tile surface */
    hoverOverlay: 'rgba(255, 255, 255, 0.03)',
    /** Light surface for partner logos that need brand-accurate rendering */
    logo: '#ffffff',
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
    /** Height of the nav bar in px for overlay positioning (must match LAYOUT.nav.height) */
    heightPx: 40,
    /** Gap between nav tabs and between overlays and nav bar (same value for visual consistency) */
    gapPx: 10,
    zIndex: 1000,
  },
  /** Desktop: cap scroll this many px before bottom (logo sits in overscroll-reveal zone) */
  scrollClampOffsetPx: 80,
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
  content: {
    padding: '10px 10px 0 10px',
    /** Desktop page inset. The nav stays 20px so it sits inside the media. */
    sideInsetPx: 10,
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
