/**
 * Animation constants and utilities
 * Standardized timing, easing, and transform values
 */

// Animation timings
export const ANIMATION_TIMINGS = {
  fast: '0.3s',
  normal: '0.6s',
} as const;

// Animation easing
export const ANIMATION_EASING = {
  ease: 'ease',
} as const;

// Common animation delays
export const ANIMATION_DELAYS = {
  short: '0.2s',
  medium: '0.3s',
  long: '0.4s',
} as const;

/** Tab switch: fade-out duration, delay before fade-in, contact dropdown close delay */
export const TAB_TRANSITION_MS = {
  fadeOut: 300,
  between: 50,
  contactCloseDelay: 300,
} as const;

/** About services section: coordinated fade and height timings (in ms) */
export const SERVICES_ANIMATION_MS = {
  fade: 300,
  height: 300,
  fadeInDelay: 200,
} as const;

// Transform values
export const TRANSFORMS = {
  slideUp: {
    hidden: 'translateY(16px)',
    visible: 'translateY(0)',
  },
  slideUpSmall: {
    hidden: 'translateY(10px)',
    visible: 'translateY(0)',
  },
} as const;

// Common transition strings
export const TRANSITIONS = {
  fast: `all ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`,
  normal: `all ${ANIMATION_TIMINGS.normal} ${ANIMATION_EASING.ease}`,
  fadeIn: `opacity ${ANIMATION_TIMINGS.normal} ${ANIMATION_EASING.ease}, transform ${ANIMATION_TIMINGS.normal} ${ANIMATION_EASING.ease}`,
  fadeInFast: `opacity ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}, transform ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`,
} as const;
