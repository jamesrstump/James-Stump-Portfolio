import React from 'react';
import { COLORS, LAYOUT, SPACING } from '../../constants/theme';
import footerLogo from '../../assets/images/footer-logo.png?url';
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
      {/* Footer logo (pre-cut asset) - Desktop: full width, height adapts so nothing is cropped */}
      {!isMobile && (
        <div
          style={{
            width: '100vw',
            maxWidth: '100vw',
            marginLeft: 'calc(-50vw + 50%)',
            lineHeight: 0,
            marginBottom: '0',
            paddingBottom: '0',
            position: 'relative',
          }}
        >
          <img
            src={footerLogo}
            alt="This Place"
            style={{
              display: 'block',
              width: '100%',
              height: 'auto',
              verticalAlign: 'bottom',
            }}
          />
        </div>
      )}

      {/* Mobile Footer Logo - Full logo, centered */}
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
