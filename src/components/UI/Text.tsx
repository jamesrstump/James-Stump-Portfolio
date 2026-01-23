import React from 'react';
import { TYPOGRAPHY, COLORS } from '../../constants/theme';

export interface TextProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'muted';
  fontWeight?: 'normal' | 'medium';
  style?: React.CSSProperties;
  className?: string;
}

/**
 * Standardized text component with consistent typography
 */
export const Text: React.FC<TextProps> = ({
  children,
  variant = 'primary',
  fontWeight = 'normal',
  style = {},
  className = '',
}) => {
  const colorMap = {
    primary: COLORS.text.primary,
    secondary: COLORS.text.secondary,
    muted: COLORS.text.muted,
  };

  return (
    <p
      style={{
        fontSize: TYPOGRAPHY.fontSize.base,
        fontWeight: TYPOGRAPHY.fontWeight[fontWeight],
        color: colorMap[variant],
        letterSpacing: TYPOGRAPHY.letterSpacing.base,
        lineHeight: TYPOGRAPHY.lineHeight.base,
        margin: 0,
        ...style,
      }}
      className={className}
    >
      {children}
    </p>
  );
};
