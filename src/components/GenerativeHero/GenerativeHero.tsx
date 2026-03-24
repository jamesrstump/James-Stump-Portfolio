import React, { useState, useCallback, useRef } from 'react';

/** Lerp between two hex colors. t in [0,1]. */
function lerpHex(hexA: string, hexB: string, t: number): string {
  const parse = (hex: string) => {
    const n = hex.replace('#', '');
    return [parseInt(n.slice(0, 2), 16), parseInt(n.slice(2, 4), 16), parseInt(n.slice(4, 6), 16)];
  };
  const [r1, g1, b1] = parse(hexA);
  const [r2, g2, b2] = parse(hexB);
  const r = Math.round(r1 + (r2 - r1) * t);
  const g = Math.round(g1 + (g2 - g1) * t);
  const b = Math.round(b1 + (b2 - b1) * t);
  return `#${[r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('')}`;
}

/** Bilinear interpolation: 4 corner colors, (x,y) in [0,1]. */
function bilerpHex(
  topLeft: string,
  topRight: string,
  bottomLeft: string,
  bottomRight: string,
  x: number,
  y: number
): string {
  const top = lerpHex(topLeft, topRight, x);
  const bottom = lerpHex(bottomLeft, bottomRight, x);
  return lerpHex(top, bottom, y);
}

/** Start frame (Figma): black background, white text. */
const START_BG = '#000000';
const START_TEXT = '#FFFFFF';

/** Bold sans-serif for main quote (start frame and one hover state). */
const FONT_QUOTE_BOLD = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif";
/** Alternate fonts that appear on hover for the main quote. */
const HERO_FONTS = [
  FONT_QUOTE_BOLD,
  "'Space Mono', monospace",
  "'Playfair Display', serif",
] as const;
/** Vibrant corner colors when pointer is over the hero (high saturation). */
const VIBRANT_CORNERS = {
  topLeft: '#0f3460',   // deep blue
  topRight: '#e94560',  // vivid red-pink
  bottomLeft: '#00b894', // teal
  bottomRight: '#fdcb6e', // golden yellow
} as const;
/** Text colors on hover: bilerp so the font visibly changes color with cursor (not always white). */
const VIBRANT_TEXT_CORNERS = {
  topLeft: '#ffffff',
  topRight: '#fff0e6',  // warm cream
  bottomLeft: '#c8f0f4', // light cyan
  bottomRight: '#ffe4ec', // soft pink
} as const;

export interface GenerativeHeroProps {
  isMobile: boolean;
  /** Aspect ratio as "width / height" e.g. "945 / 533" */
  aspectRatio: string;
  /** Optional className / container props (e.g. data-tp-cursor-force-light) */
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
}

/**
 * Generative hero: pointer/touch position over the graphic drives
 * background color, text color, and font in real time.
 * Desktop: mouse hover. Mobile: touch position.
 */
export function GenerativeHero({
  isMobile,
  aspectRatio,
  containerProps = {},
}: GenerativeHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number } | null>(null);
  const rafRef = useRef<number | null>(null);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);

  const updatePosition = useCallback((clientX: number, clientY: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (clientY - rect.top) / rect.height));
    lastPointerRef.current = { x, y };
    if (rafRef.current == null) {
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;
        const p = lastPointerRef.current;
        if (p) setPointer(p);
      });
    }
  }, []);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      e.preventDefault();
      updatePosition(e.clientX, e.clientY);
    },
    [updatePosition]
  );

  const handlePointerLeave = useCallback(() => {
    setPointer(null);
    lastPointerRef.current = null;
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const hasPointer = pointer != null;
  const nx = pointer?.x ?? 0.5;
  const ny = pointer?.y ?? 0.5;

  // Background: start frame = black; on hover = vibrant bilerp
  const bgColor = hasPointer
    ? bilerpHex(
        VIBRANT_CORNERS.topLeft,
        VIBRANT_CORNERS.topRight,
        VIBRANT_CORNERS.bottomLeft,
        VIBRANT_CORNERS.bottomRight,
        nx,
        ny
      )
    : START_BG;

  // On hover: text color bilerps through its own palette so it’s not always white
  const quoteColor = hasPointer
    ? bilerpHex(
        VIBRANT_TEXT_CORNERS.topLeft,
        VIBRANT_TEXT_CORNERS.topRight,
        VIBRANT_TEXT_CORNERS.bottomLeft,
        VIBRANT_TEXT_CORNERS.bottomRight,
        nx,
        ny
      )
    : START_TEXT;
  const attributionColor = quoteColor;

  // Main quote font: start = bold sans; on hover = cycle by x (Inter bold → Space Mono → Playfair)
  const quoteFontIndex = hasPointer ? Math.min(2, Math.floor(nx * 3)) : 0;
  const quoteFontFamily = HERO_FONTS[quoteFontIndex];
  const quoteFontWeight = quoteFontIndex === 0 ? 700 : 400;
  // Attribution uses same family, always regular
  const attributionFontFamily = quoteFontFamily;
  const attributionFontWeight = 400;

  return (
    <div
      ref={containerRef}
      {...containerProps}
      style={{
        width: '100%',
        aspectRatio,
        position: 'relative',
        overflow: 'hidden',
        touchAction: 'none',
        transition: 'background-color 0.15s ease-out',
        backgroundColor: bgColor,
        padding: isMobile ? '20px' : '32px',
        boxSizing: 'border-box',
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerCancel={handlePointerLeave}
    >
      {/* Main quote: top-left, bold, large — start frame match */}
      <div
        style={{
          position: 'absolute',
          top: isMobile ? 20 : 32,
          left: isMobile ? 20 : 32,
          right: isMobile ? 20 : '35%',
          fontFamily: quoteFontFamily,
          fontWeight: quoteFontWeight,
          fontSize: isMobile ? 'clamp(28px, 8vw, 44px)' : 'clamp(40px, 4.5vw, 72px)',
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
          color: quoteColor,
          transition: 'font-family 0.15s ease-out, font-weight 0.15s ease-out, color 0.15s ease-out',
        }}
      >
        Feet on the ground.
        <br />
        Head in the sky.
      </div>

      {/* Attribution: bottom-right, regular, smaller */}
      <div
        style={{
          position: 'absolute',
          bottom: isMobile ? 20 : 32,
          right: isMobile ? 20 : 32,
          fontFamily: attributionFontFamily,
          fontWeight: attributionFontWeight,
          fontSize: isMobile ? '12px' : '14px',
          lineHeight: 1.4,
          letterSpacing: '0.01em',
          textAlign: 'right',
          color: attributionColor,
          transition: 'font-family 0.15s ease-out, color 0.15s ease-out',
        }}
      >
        Talking Heads
        <br />
        This Must Be the Place
      </div>
    </div>
  );
}
