import React from 'react';
import { COLORS, LAYOUT, SPACING } from '../../constants/theme';
import { LogoSVG } from '../Logo/LogoSVG';

export interface FooterProps {
  isMobile: boolean;
  footerRef: React.RefObject<HTMLElement | null>;
}

export const Footer: React.FC<FooterProps> = ({ isMobile, footerRef }) => {
  return (
    <footer
      ref={footerRef}
      style={{
        padding: isMobile ? `0 ${SPACING.md} 0 ${SPACING.md}` : `${SPACING.footer} ${SPACING.md} 0 ${SPACING.md}`,
        paddingBottom: isMobile ? '0' : '0',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}
    >
      {/* Faded Logo - Desktop only */}
      {!isMobile && (
        <div
          style={{
            width: '100%',
            opacity: COLORS.logoOpacity,
            lineHeight: 0,
            marginBottom: '0',
            paddingBottom: '0',
            position: 'relative',
          }}
        >
          <div style={{ width: '100%', aspectRatio: '1260 / 208' }}>
            <LogoSVG />
          </div>
        </div>
      )}

      {/* Mobile Footer Logo - Full logo, centered, with balanced spacing */}
      {isMobile && (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: LAYOUT.footer.mobileLogoPadding,
            width: '100%',
          }}
        >
          <div
            style={{
              width: 'min(320px, 80vw)',
              maxWidth: '100%',
              aspectRatio: '1260 / 208',
              opacity: COLORS.logoOpacity,
              lineHeight: 0,
              pointerEvents: 'none',
            }}
          >
            <LogoSVG />
          </div>
        </div>
      )}
    </footer>
  );
};
