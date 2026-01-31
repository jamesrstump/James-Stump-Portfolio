/**
 * Animation utility functions
 * Returns style objects for common animation patterns
 */

import { TRANSFORMS, TRANSITIONS, ANIMATION_TIMINGS, ANIMATION_EASING } from '../constants/animations';

export interface AnimationStyles {
  opacity: number;
  transform: string;
  transition: string;
}

/**
 * Get fade-in slide-up animation styles
 * @param isVisible - Whether the element should be visible
 * @param delay - Optional delay in seconds (e.g., '0.2s')
 * @returns Style object with opacity, transform, and transition
 */
export function getFadeInStyles(
  isVisible: boolean,
  delay?: string
): AnimationStyles {
  const transition = delay
    ? `opacity ${ANIMATION_TIMINGS.normal} ${ANIMATION_EASING.ease} ${delay}, transform ${ANIMATION_TIMINGS.normal} ${ANIMATION_EASING.ease} ${delay}`
    : TRANSITIONS.fadeIn;
  return {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? TRANSFORMS.slideUp.visible : TRANSFORMS.slideUp.hidden,
    transition,
  };
}

/**
 * Get fade-in slide-up (small) animation styles
 * @param isVisible - Whether the element should be visible
 * @returns Style object with opacity, transform, and transition
 */
export function getFadeInSmallStyles(isVisible: boolean): AnimationStyles {
  return {
    opacity: isVisible ? 1 : 0,
    transform: isVisible ? TRANSFORMS.slideUpSmall.visible : TRANSFORMS.slideUpSmall.hidden,
    transition: TRANSITIONS.fadeInFast,
  };
}
