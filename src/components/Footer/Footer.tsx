import React from 'react';

export interface FooterProps {
  isMobile: boolean;
  footerRef: React.RefObject<HTMLElement | null>;
}

export const Footer: React.FC<FooterProps> = ({ footerRef }) => {
  return (
    <footer
      ref={footerRef}
      style={{
        position: 'relative',
      }}
    />
  );
};
