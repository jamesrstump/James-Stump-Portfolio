import React from 'react';
import { getFadeInStyles } from '../../utils/animations';
import { TYPOGRAPHY, COLORS, SPACING } from '../../constants/theme';

export interface ServiceItemProps {
  title: string;
  body: string;
  isVisible: boolean;
}

/**
 * Service item component for the About page services section
 */
export const ServiceItem: React.FC<ServiceItemProps> = ({ title, body, isVisible }) => {
  const animationStyles = getFadeInStyles(isVisible);

  return (
    <div style={animationStyles}>
      <p style={{
        fontSize: TYPOGRAPHY.fontSize.base,
        color: COLORS.text.primary,
        fontWeight: TYPOGRAPHY.fontWeight.medium,
        letterSpacing: TYPOGRAPHY.letterSpacing.base,
        lineHeight: TYPOGRAPHY.lineHeight.base,
        margin: `0 0 ${SPACING.xs} 0`,
      }}>
        {title}
      </p>
      <p style={{
        fontSize: TYPOGRAPHY.fontSize.base,
        color: COLORS.text.muted,
        fontWeight: TYPOGRAPHY.fontWeight.normal,
        letterSpacing: TYPOGRAPHY.letterSpacing.base,
        lineHeight: TYPOGRAPHY.lineHeight.base,
        margin: 0,
      }}>
        {body}
      </p>
    </div>
  );
};
