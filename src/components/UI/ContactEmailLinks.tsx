import React from 'react';
import { COLORS, TYPOGRAPHY, SPACING } from '../../constants/theme';
import { ANIMATION_TIMINGS, ANIMATION_EASING } from '../../constants/animations';

export type ContactEmailId = 'hello' | 'careers';

export interface ContactEmailLinksProps {
  hoveredEmail: ContactEmailId | null;
  onHoverChange: (email: ContactEmailId | null) => void;
  onMouseEnterLink?: () => void;
  onMouseLeaveLink?: () => void;
  /** Margin below the first link (desktop: SPACING.sm, mobile: SPACING.md) */
  firstLinkMarginBottom?: string;
}

const linkTransition = `color ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`;

export const ContactEmailLinks: React.FC<ContactEmailLinksProps> = ({
  hoveredEmail,
  onHoverChange,
  onMouseEnterLink,
  onMouseLeaveLink,
  firstLinkMarginBottom = SPACING.sm,
}) => {
  const baseLinkStyle: React.CSSProperties = {
    display: 'block',
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    letterSpacing: TYPOGRAPHY.letterSpacing.base,
    textDecoration: 'none',
    cursor: 'pointer',
    lineHeight: '1.4',
    transition: linkTransition,
  };

  return (
    <>
      <a
        href="mailto:hello@thisplace.com"
        onMouseEnter={() => {
          onMouseEnterLink?.();
          onHoverChange('hello');
        }}
        onMouseLeave={() => {
          onMouseLeaveLink?.();
          onHoverChange(null);
        }}
        style={{
          ...baseLinkStyle,
          color: hoveredEmail === 'hello' ? COLORS.text.primary : COLORS.text.secondary,
          marginBottom: firstLinkMarginBottom,
        }}
      >
        hello@thisplace.com
      </a>
      <a
        href="mailto:careers@thisplace.com"
        onMouseEnter={() => {
          onMouseEnterLink?.();
          onHoverChange('careers');
        }}
        onMouseLeave={() => {
          onMouseLeaveLink?.();
          onHoverChange(null);
        }}
        style={{
          ...baseLinkStyle,
          color: hoveredEmail === 'careers' ? COLORS.text.primary : COLORS.text.secondary,
        }}
      >
        careers@thisplace.com
      </a>
    </>
  );
};
