import React from 'react';
import { COLORS, LAYOUT, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { TRANSITIONS } from '../../constants/animations';
import { getNavSectionBorderRadius, type NavSectionPosition } from './navSectionStyles';

export interface NavTabProps {
  label: React.ReactNode;
  isActive: boolean;
  isHovered: boolean;
  onClick: () => void;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  variant: 'desktop' | 'mobile';
  width?: string;
  flex?: number;
  /** Which tab in the row — controls outer corner rounding */
  position?: NavSectionPosition;
}

export const NavTab: React.FC<NavTabProps> = ({
  label,
  isActive,
  isHovered,
  onClick,
  onMouseEnter,
  onMouseLeave,
  variant,
  width,
  flex,
  position = 'middle',
}) => {
  const baseStyle: React.CSSProperties = {
    font: 'inherit',
    boxSizing: 'border-box',
    marginLeft: 0,
    marginRight: 0,
    backgroundColor: COLORS.background.nav,
    boxShadow: `inset 0 0 0 999px ${isHovered ? COLORS.background.hoverOverlay : 'rgba(255, 255, 255, 0)'}`,
    backdropFilter: 'blur(20px)',
    WebkitBackdropFilter: 'blur(20px)',
    border: 'none',
    ...getNavSectionBorderRadius(position),
    padding: variant === 'desktop' ? `${SPACING.sm} ${SPACING.md}` : LAYOUT.mobileNav.padding,
    cursor: 'pointer',
    transition: TRANSITIONS.fast,
    textAlign: variant === 'desktop' ? 'left' : 'center',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: variant === 'desktop' ? 'flex-start' : 'center',
    height: LAYOUT.nav.height,
    ...(width && { width }),
    ...(flex !== undefined && { flex }),
    ...(variant === 'desktop' && {
      overflow: 'hidden' as const,
      minWidth: 0,
    }),
  };

  const labelStyle: React.CSSProperties = {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    color: isActive ? COLORS.text.primary : COLORS.text.secondary,
    letterSpacing: TYPOGRAPHY.letterSpacing.base,
    lineHeight: 1,
    ...(variant === 'desktop' && {
      marginLeft: LAYOUT.nav.labelInsetLeft,
      flex: 1,
      minWidth: 0,
      overflow: 'hidden',
    }),
  };

  return (
    <button
      type="button"
      aria-current={isActive ? 'page' : undefined}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={baseStyle}
    >
      <span style={labelStyle}>{label}</span>
    </button>
  );
};
