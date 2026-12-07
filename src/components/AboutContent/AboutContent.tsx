import React, { useEffect, useState } from 'react';
import { COLORS, SPACING } from '../../constants/theme';
import { TRANSITIONS } from '../../constants/animations';
import { ABOUT_ASSETS } from '../../constants/assets';
import {
  ABOUT_COPY,
  ABOUT_UNIFIED_FONT_SIZE,
  ABOUT_UNIFIED_TYPE,
  CLIENTS,
  CURRENT_LOCATION,
  LOCATIONS,
  PHOTO_STRIP,
  SHOW_LIVE_TIME,
  SHOW_PHOTO_STRIP,
  SOCIAL_LINKS,
} from '../../constants/about';
import { getFadeInStyles } from '../../utils/animations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';

export interface AboutContentProps {
  isMobile: boolean;
  activeTab: 'work' | 'about';
}

const ABOUT_COLORS = {
  label: '#7a7a7a',
  body: '#f8f8f8',
} as const;

const ABOUT_TYPOGRAPHY = {
  fontSize: ABOUT_UNIFIED_TYPE ? ABOUT_UNIFIED_FONT_SIZE : '20px',
  nameFontSize: '20px',
  letterSpacing: '-0.15px',
  lineHeight: {
    heading: '1.2',
    body: '1.4',
  },
} as const;

/** Client grid: up to 5 tiles. Width fills the row, capped at the current tile size. */
const CLIENT_COLUMNS = 5;
const CLIENT_TILE_WIDTH = 134;
const CLIENT_TILE_MIN = 100;
const CLIENT_TILE_GAP = 12;
const CLIENT_TILE_HEIGHT = '112px';
const CLIENT_GRID_WIDTH =
  CLIENT_COLUMNS * CLIENT_TILE_WIDTH + (CLIENT_COLUMNS - 1) * CLIENT_TILE_GAP;
/** Logo cap at max tile width; scaled with the tile via cqw. */
const CLIENT_LOGO_MAX_HEIGHT = 34;
/** Shared surface for client tiles and social circles. */
const TILE_SURFACE = '#0f0f0f';
const SOCIAL_HOVER = '#0274B3';
const MAIL_HOVER = '#e95147';
/** Circles are 80px. Glyphs are a fixed 22px. */
const SOCIAL_CIRCLE_SIZE = 80;
const SOCIAL_ICON_SIZE = 22;
const INTRO_MAX_WIDTH = '600px';

const labelStyle: React.CSSProperties = {
  margin: 0,
  fontSize: ABOUT_TYPOGRAPHY.fontSize,
  fontWeight: 400,
  color: ABOUT_COLORS.label,
  letterSpacing: ABOUT_TYPOGRAPHY.letterSpacing,
  lineHeight: ABOUT_TYPOGRAPHY.lineHeight.heading,
};

/** Column counts where another tile still stays at least CLIENT_TILE_MIN wide. */
const clientColumnMinWidth = (columns: number) =>
  columns * CLIENT_TILE_MIN + (columns - 1) * CLIENT_TILE_GAP;

/** Scoped CSS for layout and states that inline styles can't express */
const ABOUT_CSS = `
.about-column > * { max-width: 100%; min-width: 0; }
.about-clients-wrap { container: clients / inline-size; width: ${CLIENT_GRID_WIDTH}px; max-width: 100%; }
.about-clients {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  width: 100%;
  justify-content: start;
  gap: ${CLIENT_TILE_GAP}px;
  grid-template-columns: repeat(1, minmax(0, ${CLIENT_TILE_WIDTH}px));
}
@container clients (min-width: ${clientColumnMinWidth(2)}px) {
  .about-clients { grid-template-columns: repeat(2, minmax(0, ${CLIENT_TILE_WIDTH}px)); }
}
@container clients (min-width: ${clientColumnMinWidth(3)}px) {
  .about-clients { grid-template-columns: repeat(3, minmax(0, ${CLIENT_TILE_WIDTH}px)); }
}
@container clients (min-width: ${clientColumnMinWidth(4)}px) {
  .about-clients { grid-template-columns: repeat(4, minmax(0, ${CLIENT_TILE_WIDTH}px)); }
}
@container clients (min-width: ${clientColumnMinWidth(5)}px) {
  .about-clients { grid-template-columns: repeat(5, minmax(0, ${CLIENT_TILE_WIDTH}px)); }
}
.about-client {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: ${CLIENT_TILE_HEIGHT};
  border-radius: 12px;
  background: ${TILE_SURFACE};
  box-shadow: inset 0 0 0 999px rgba(255, 255, 255, 0);
  container: client / inline-size;
  transition: box-shadow 0.3s ease;
}
.about-social {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: ${SOCIAL_CIRCLE_SIZE}px;
  height: ${SOCIAL_CIRCLE_SIZE}px;
  border-radius: 50%;
  background: ${TILE_SURFACE};
  color: inherit;
  text-decoration: none;
  transition: background-color 0.3s ease;
}
.about-social img {
  width: ${SOCIAL_ICON_SIZE}px;
  height: ${SOCIAL_ICON_SIZE}px;
  display: block;
}
@media (hover: hover) and (pointer: fine) {
  .about-client:hover { box-shadow: inset 0 0 0 999px ${COLORS.background.hoverOverlay}; }
  .about-social:hover { background: ${SOCIAL_HOVER}; }
  .about-social--mail:hover { background: ${MAIL_HOVER}; }
}
.about-client img {
  height: calc(${CLIENT_LOGO_MAX_HEIGHT} / ${CLIENT_TILE_WIDTH} * 100cqw);
  width: auto;
  max-width: 77%;
  object-fit: contain;
}
.about-photo-strip { display: flex; gap: 12px; overflow-x: auto; scroll-snap-type: x mandatory; }
.about-photo-strip img { flex: 0 0 auto; scroll-snap-align: start; border-radius: 12px; filter: grayscale(1); object-fit: cover; }
`;

function useLocalTimes(enabled: boolean) {
  const format = () =>
    Object.fromEntries(
      LOCATIONS.map((loc) => [
        loc.id,
        new Intl.DateTimeFormat('en-US', {
          hour: 'numeric',
          minute: '2-digit',
          timeZone: loc.timeZone,
        }).format(new Date()),
      ]),
    ) as Record<string, string>;

  const [times, setTimes] = useState<Record<string, string> | null>(null);

  useEffect(() => {
    if (!enabled) return;
    setTimes(format());
    const id = window.setInterval(() => setTimes(format()), 30_000);
    return () => window.clearInterval(id);
  }, [enabled]);

  return times;
}

/** Current city, with an optional live local time, shown inline after the title */
function CurrentLocation() {
  const times = useLocalTimes(SHOW_LIVE_TIME);
  const current = LOCATIONS.find((l) => l.id === CURRENT_LOCATION);
  if (!current) return null;

  return (
    <span aria-label={`Currently in ${current.label}`}>
      {current.label}
      {SHOW_LIVE_TIME && (
        <>
          {' '}
          <span style={{ fontVariantNumeric: 'tabular-nums' }}>{times?.[current.id] ?? ''}</span>
        </>
      )}
    </span>
  );
}

export function AboutContent({ isMobile, activeTab }: AboutContentProps) {
  const [contentRef, contentVisible] = useScrollAnimation(isMobile ? activeTab : null);
  const [hoveredClient, setHoveredClient] = useState<string | null>(null);
  const [hoveredSocial, setHoveredSocial] = useState<string | null>(null);

  return (
    <div
      ref={contentRef}
      className="about-column"
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: SPACING.sectionGap,
        width: 'fit-content',
        maxWidth: '100%',
        ...(isMobile ? getFadeInStyles(contentVisible) : { opacity: 1 }),
      }}
    >
      <style>{ABOUT_CSS}</style>

      {/* Desktop: extra 20px so the photo sits 80px above the name (section gap is 60px) */}
      <section id="profile" aria-label="Profile" style={{ marginBottom: isMobile ? 0 : '20px' }}>
        <div
          style={{
            // Two client tiles wide (incl. the gap between them), square
            width: isMobile
              ? `calc((100% - ${(CLIENT_COLUMNS - 1) * 8}px) / ${CLIENT_COLUMNS} * 2 + 8px)`
              : `${CLIENT_TILE_WIDTH * 2 + CLIENT_TILE_GAP}px`,
            aspectRatio: '1 / 1',
            borderRadius: '12px',
            overflow: 'hidden',
            flexShrink: 0,
          }}
        >
          <img
            src={ABOUT_ASSETS.profileImage}
            alt="James Stump"
            draggable={false}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </section>

      <section id="intro" aria-labelledby="about-name">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <h1
              id="about-name"
              style={{
                margin: 0,
                fontSize: ABOUT_TYPOGRAPHY.nameFontSize,
                fontWeight: 500,
                color: ABOUT_COLORS.body,
                letterSpacing: '0px',
                lineHeight: 1.1,
              }}
            >
              {ABOUT_COPY.name}
            </h1>
            <p style={labelStyle}>
              {ABOUT_COPY.title}
              <span aria-hidden style={{ margin: '0 0.5em' }}>
                ·
              </span>
              <CurrentLocation />
            </p>
          </div>
          <p style={{ ...labelStyle, maxWidth: isMobile ? '100%' : INTRO_MAX_WIDTH, textWrap: 'pretty' } as React.CSSProperties}>{ABOUT_COPY.intro}</p>
        </div>
      </section>

      <section id="clients" aria-labelledby="clients-heading">
        <div className="about-clients-wrap" style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <h2
            id="clients-heading"
            style={{
              ...labelStyle,
              position: 'relative',
              width: '100%',
              height: `${ABOUT_TYPOGRAPHY.lineHeight.heading}em`,
            }}
          >
            <span
              aria-hidden={hoveredClient !== null}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                whiteSpace: 'nowrap',
                opacity: hoveredClient ? 0 : 1,
                transition: TRANSITIONS.fast,
              }}
            >
              {ABOUT_COPY.clientsHeading}
            </span>
            <span
              aria-hidden={!hoveredClient}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                whiteSpace: 'nowrap',
                opacity: hoveredClient ? 1 : 0,
                transition: TRANSITIONS.fast,
              }}
            >
              {hoveredClient ?? ABOUT_COPY.clientsHeading}
            </span>
          </h2>
          <ul className="about-clients" onMouseLeave={() => setHoveredClient(null)}>
            {CLIENTS.map((client) => (
              <li
                key={client.name}
                className="about-client"
                onMouseEnter={() => {
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    setHoveredClient(client.name);
                  }
                }}
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  draggable={false}
                  style={client.scale ? { transform: `scale(${client.scale})` } : undefined}
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      {SHOW_PHOTO_STRIP && PHOTO_STRIP.length > 0 && (
        <section id="photos" aria-label="Photos">
          <div className="about-photo-strip">
            {PHOTO_STRIP.map((photo) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                style={{ width: isMobile ? '70%' : '200px', height: isMobile ? 'auto' : '250px' }}
              />
            ))}
          </div>
        </section>
      )}

      <section id="find-me" aria-labelledby="find-me-heading">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', marginBottom: isMobile ? '140px' : '80px' }}>
          <h2
            id="find-me-heading"
            style={{
              ...labelStyle,
              position: 'relative',
              width: '100%',
              height: `${ABOUT_TYPOGRAPHY.lineHeight.heading}em`,
            }}
          >
            <span
              aria-hidden={hoveredSocial !== null}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                whiteSpace: 'nowrap',
                opacity: hoveredSocial ? 0 : 1,
                transition: TRANSITIONS.fast,
              }}
            >
              {ABOUT_COPY.findMeHeading}
            </span>
            <span
              aria-hidden={!hoveredSocial}
              style={{
                position: 'absolute',
                left: 0,
                top: 0,
                whiteSpace: 'nowrap',
                opacity: hoveredSocial ? 1 : 0,
                transition: TRANSITIONS.fast,
              }}
            >
              {hoveredSocial ?? ABOUT_COPY.findMeHeading}
            </span>
          </h2>
          <div
            style={{ display: 'flex', alignItems: 'center', gap: CLIENT_TILE_GAP }}
            onMouseLeave={() => setHoveredSocial(null)}
          >
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.name}
                href={link.href}
                {...(link.href.startsWith('mailto:')
                  ? {}
                  : { target: '_blank', rel: 'noopener noreferrer' })}
                aria-label={link.label}
                className={link.iconKey === 'mail' ? 'about-social about-social--mail' : 'about-social'}
                onMouseEnter={() => {
                  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
                    setHoveredSocial(link.label);
                  }
                }}
              >
                <img
                  src={ABOUT_ASSETS.socialIcons[link.iconKey]}
                  alt=""
                  aria-hidden
                />
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
