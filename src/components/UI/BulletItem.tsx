import React from 'react';
import { getFadeInStyles } from '../../utils/animations';
import { TYPOGRAPHY, COLORS, SPACING } from '../../constants/theme';

export interface BulletItemProps {
  text: string;
  isVisible: boolean;
}

/**
 * Bullet item component with dot indicator
 */
export const BulletItem: React.FC<BulletItemProps> = ({ text, isVisible }) => {
  const animationStyles = getFadeInStyles(isVisible);

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: SPACING.xs,
      ...animationStyles,
    }}>
      {/* Bullet Dot */}
      <div style={{
        width: '3px',
        height: '3px',
        backgroundColor: COLORS.text.primary,
        borderRadius: '50%',
        flexShrink: 0,
      }} />
      <p style={{
        fontSize: TYPOGRAPHY.fontSize.base,
        color: COLORS.text.primary,
        fontWeight: TYPOGRAPHY.fontWeight.normal,
        letterSpacing: TYPOGRAPHY.letterSpacing.base,
        lineHeight: TYPOGRAPHY.lineHeight.base,
        margin: 0,
      }}>
        {text}
      </p>
    </div>
  );
};
