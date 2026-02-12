import React from 'react';
import { BORDER_RADIUS, COLORS, LAYOUT, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { TRANSITIONS } from '../../constants/animations';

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
  children?: React.ReactNode;
  buttonRef?: React.RefObject<HTMLButtonElement | null>;
  minHeight?: string;
  justifyContent?: 'flex-start' | 'center';
  /** When true, label always uses secondary color (e.g. Contact tab) */
  labelAlwaysSecondary?: boolean;
  /** When true, label uses primary color (e.g. "What we did" when overlay open) */
  labelUsePrimary?: boolean;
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
  children,
  buttonRef,
  minHeight,
  justifyContent = 'center',
  labelAlwaysSecondary = false,
  labelUsePrimary = false,
}) => {
  const baseStyle: React.CSSProperties = {
    font: 'inherit',
    boxSizing: 'border-box',
    backgroundColor: isHovered ? COLORS.background.navHover : COLORS.background.nav,
    backdropFilter: 'blur(20px)',
    border: 'none',
    borderRadius: BORDER_RADIUS.sm,
    padding: variant === 'desktop' ? `${SPACING.sm} ${SPACING.md}` : LAYOUT.mobileNav.padding,
    cursor: 'pointer',
    transition: TRANSITIONS.fast,
    textAlign: variant === 'desktop' ? 'left' : 'center',
    display: 'flex',
    flexDirection: children ? 'column' : 'row',
    alignItems: variant === 'desktop' ? (children ? 'flex-start' : 'center') : 'center',
    justifyContent: variant === 'desktop' && !children ? 'flex-start' : (children ? justifyContent : 'center'),
    ...(width && { width }),
    ...(flex !== undefined && { flex }),
    ...(variant === 'desktop' && !children && { height: LAYOUT.nav.height }),
    ...(variant === 'desktop' && children && { minHeight: minHeight ?? LAYOUT.nav.height }),
    ...(minHeight && { minHeight }),
    ...(children && { overflow: 'hidden' as const }),
  };

  const labelColor = labelUsePrimary
    ? COLORS.text.primary
    : labelAlwaysSecondary
      ? COLORS.text.secondary
      : (isActive ? COLORS.text.primary : COLORS.text.secondary);
  const labelStyle: React.CSSProperties = {
    fontSize: TYPOGRAPHY.fontSize.base,
    fontWeight: TYPOGRAPHY.fontWeight.normal,
    color: labelColor,
    letterSpacing: TYPOGRAPHY.letterSpacing.base,
    ...(variant === 'mobile' && { lineHeight: 1 }),
    ...(variant === 'desktop' && !children && { lineHeight: 1 }),
  };

  return (
    <button
      type="button"
      ref={buttonRef}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={baseStyle}
    >
      {children ? (
        <>
          <div
            style={{
              flexShrink: 0,
              minHeight: '20px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span style={labelStyle}>{label}</span>
          </div>
          {children}
        </>
      ) : (
        <span style={labelStyle}>{label}</span>
      )}
    </button>
  );
};
