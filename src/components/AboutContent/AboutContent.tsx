import React, { useState, useMemo } from 'react';
import { BORDER_RADIUS, COLORS, LAYOUT, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { ABOUT_ASSETS, PARTNER_LOGOS, TEAM_PHOTOS } from '../../constants/assets';
import { TEAM_MEMBERS, TeamMember } from '../../constants/team';
import { getFadeInStyles } from '../../utils/animations';
import { TRANSITIONS, TRANSFORMS, ANIMATION_DELAYS } from '../../constants/animations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Video } from '../Video/Video';
import { ServiceItem } from '../UI/ServiceItem';

export interface AboutContentProps {
  isMobile: boolean;
  activeTab: 'work' | 'about' | 'ai' | 'contact';
  onNavigateToAI?: () => void;
}

export function AboutContent({ isMobile, activeTab, onNavigateToAI }: AboutContentProps) {
  const [heroRef, heroVisible] = useScrollAnimation(activeTab);
  const [partnersRef, partnersVisible] = useScrollAnimation(activeTab);
  const [servicesRef, servicesVisible] = useScrollAnimation(activeTab);
  const [teamRef, teamVisible] = useScrollAnimation(activeTab);
  const [hoveredMember, setHoveredMember] = useState<TeamMember | null>(null);
  const [moreAboutAIHovered, setMoreAboutAIHovered] = useState(false);

  const teamMembers = useMemo(
    () =>
      TEAM_MEMBERS.map((member) => ({
        ...member,
        imageSrc: TEAM_PHOTOS[member.imageKey],
      })),
    []
  );

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
        gap: LAYOUT.grid.gap,
        paddingBottom: SPACING.xxl,
      }}
    >
      <section
        id="introduction"
        ref={heroRef}
        style={{
          gridColumn: '1 / -1',
          display: 'flex',
          flexDirection: 'column',
          gap: SPACING.xxl,
          ...getFadeInStyles(heroVisible),
        }}
      >
        <p
          style={{
            fontSize: TYPOGRAPHY.fontSize.base,
            color: COLORS.text.muted,
            fontWeight: TYPOGRAPHY.fontWeight.normal,
            letterSpacing: TYPOGRAPHY.letterSpacing.base,
            lineHeight: '1.4',
            margin: 0,
            maxWidth: '340px',
            paddingTop: isMobile ? SPACING.md : 0,
          }}
        >
          We work where the future is still being figured out: new products new positions new possibilities.
        </p>
        <Video
          key={isMobile ? 'about-hero-mobile' : 'about-hero-desktop'}
          src={isMobile ? ABOUT_ASSETS.hero.mobile : ABOUT_ASSETS.hero.desktop}
          aspectRatio={isMobile ? '625 / 710' : '945 / 533'}
          loadImmediately={true}
          style={{ width: '100%' }}
          containerProps={{ 'data-tp-cursor-force-light': 'true' }}
        />
      </section>

      <section
        id="services"
        ref={servicesRef}
        style={{
          gridColumn: '1 / -1',
          marginTop: SPACING.sectionGap,
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.grid.gapMedium,
          ...getFadeInStyles(servicesVisible),
        }}
      >
        <p
          style={{
            fontSize: TYPOGRAPHY.fontSize.base,
            color: COLORS.text.muted,
            fontWeight: TYPOGRAPHY.fontWeight.normal,
            letterSpacing: TYPOGRAPHY.letterSpacing.base,
            lineHeight: '1.4',
            margin: 0,
            maxWidth: '469px',
          }}
        >
          We work directly with marketing leaders to shape the next move. We concept ideas, develop strategies, and make the vision tangible through stories, design, and experiences.
        </p>
        <div style={{ display: 'flex', gap: SPACING.xl, marginTop: SPACING.xl }}>
          <div style={{ flex: 1, maxWidth: '360px' }}>
            <p
              style={{
                fontSize: TYPOGRAPHY.fontSize.base,
                color: COLORS.text.muted,
                fontWeight: TYPOGRAPHY.fontWeight.normal,
                letterSpacing: TYPOGRAPHY.letterSpacing.base,
                lineHeight: '1.4',
                margin: `0 0 ${SPACING.xl} 0`,
              }}
            >
              A partner to plan your future
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <ServiceItem title="AI strategy" body="Positioning, architecture and naming, go to market" isVisible={servicesVisible} />
              <ServiceItem title="Brand strategy" body="Positioning, architecture and naming, go to market" isVisible={servicesVisible} />
              <ServiceItem title="Product strategy" body="New proposition and product development" isVisible={servicesVisible} />
              <ServiceItem title="Experience strategy" body="Experience visioning and ideation, service design" isVisible={servicesVisible} />
              <ServiceItem title="Org enablement" body="Organizational design, strategic planning, optimizing process" isVisible={servicesVisible} />
            </div>
            {onNavigateToAI && (
              <div style={{ marginTop: '40px' }}>
                <button
                  type="button"
                  onClick={onNavigateToAI}
                  onMouseEnter={() => setMoreAboutAIHovered(true)}
                  onMouseLeave={() => setMoreAboutAIHovered(false)}
                  style={{
                    font: 'inherit',
                    boxSizing: 'border-box',
                    backgroundColor: moreAboutAIHovered ? COLORS.background.navHover : COLORS.background.nav,
                    backdropFilter: 'blur(20px)',
                    border: 'none',
                    borderRadius: BORDER_RADIUS.sm,
                    padding: `${SPACING.sm} ${SPACING.md}`,
                    cursor: 'pointer',
                    transition: TRANSITIONS.fast,
                    textAlign: 'left',
                    height: LAYOUT.nav.height,
                    display: 'flex',
                    alignItems: 'center',
                  }}
                >
                  <span
                    style={{
                      fontSize: TYPOGRAPHY.fontSize.base,
                      fontWeight: TYPOGRAPHY.fontWeight.normal,
                      color: moreAboutAIHovered ? COLORS.text.primary : COLORS.text.secondary,
                      letterSpacing: TYPOGRAPHY.letterSpacing.base,
                    }}
                  >
                    More about AI
                  </span>
                </button>
              </div>
            )}
          </div>
          <div style={{ flex: 1, maxWidth: '360px' }}>
            <p
              style={{
                fontSize: TYPOGRAPHY.fontSize.base,
                color: COLORS.text.muted,
                fontWeight: TYPOGRAPHY.fontWeight.normal,
                letterSpacing: TYPOGRAPHY.letterSpacing.base,
                lineHeight: '1.4',
                margin: `0 0 ${SPACING.xl} 0`,
              }}
            >
              A partner to bring your brand to life
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <ServiceItem title="Creative concepting" body="Showcasing the future of the brand" isVisible={servicesVisible} />
              <ServiceItem title="Brand identity & design" body="Design systems, GTM toolkits and assets" isVisible={servicesVisible} />
              <ServiceItem title="Experience prototyping" body="Rapid building and testing of experience concepts" isVisible={servicesVisible} />
              <ServiceItem title="Customer experience design" body="Digital, product and physical retail design" isVisible={servicesVisible} />
            </div>
          </div>
        </div>
      </section>

      <section
        id="partners"
        ref={partnersRef}
        style={{
          gridColumn: '1 / -1',
          marginTop: SPACING.sectionGap,
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.grid.gapLarge,
          ...getFadeInStyles(partnersVisible, ANIMATION_DELAYS.short),
        }}
      >
        <p
          style={{
            fontSize: TYPOGRAPHY.fontSize.base,
            color: COLORS.text.muted,
            fontWeight: TYPOGRAPHY.fontWeight.normal,
            letterSpacing: TYPOGRAPHY.letterSpacing.base,
            lineHeight: '1.4',
            margin: 0,
          }}
        >
          We're proud to partner with the best.
        </p>
        <div
          style={{
            display: 'flex',
            columnGap: SPACING.xxxl,
            rowGap: SPACING.xl,
            flexWrap: 'wrap',
            alignItems: 'flex-start',
          }}
        >
          {PARTNER_LOGOS.map((partner, i) => (
            <div
              key={i}
              style={{
                height: '40px',
                width: 'auto',
                backgroundColor: 'white',
                borderRadius: BORDER_RADIUS.sm,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                opacity: partnersVisible ? 1 : 0,
                transform: partnersVisible ? TRANSFORMS.slideUp.visible : TRANSFORMS.slideUp.hidden,
                transition: TRANSITIONS.fadeIn,
                overflow: 'hidden',
              }}
            >
              <img
                src={partner.logo}
                alt={`${partner.name} logo`}
                style={{ height: '100%', width: 'auto', objectFit: 'contain', display: 'block' }}
              />
            </div>
          ))}
        </div>
      </section>

      <section
        id="team"
        ref={teamRef}
        style={{
          gridColumn: '1 / -1',
          marginTop: SPACING.sectionGap,
          display: 'flex',
          flexDirection: 'column',
          gap: '0px',
          ...getFadeInStyles(teamVisible),
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <p
            style={{
              fontSize: TYPOGRAPHY.fontSize.base,
              color: COLORS.text.muted,
              fontWeight: TYPOGRAPHY.fontWeight.normal,
              letterSpacing: TYPOGRAPHY.letterSpacing.base,
              lineHeight: '1.4',
              margin: 0,
            }}
          >
            Our leadership team
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '620px' }}>
            {teamMembers.map((member) => (
              <button
                key={member.id}
                onContextMenu={(e) => e.preventDefault()}
                onMouseEnter={() => setHoveredMember(member)}
                onMouseLeave={() => setHoveredMember(null)}
                onFocus={() => setHoveredMember(member)}
                onBlur={() => setHoveredMember(null)}
                style={{
                  font: 'inherit',
                  width: `${LAYOUT.teamPhotoRect.widthPx}px`,
                  height: `${LAYOUT.teamPhotoRect.heightPx}px`,
                  backgroundColor: 'transparent',
                  borderRadius: BORDER_RADIUS.sm,
                  overflow: 'hidden',
                  opacity: teamVisible ? (hoveredMember?.id === member.id ? 0.8 : 1) : 0,
                  transform: teamVisible ? TRANSFORMS.slideUp.visible : TRANSFORMS.slideUp.hidden,
                  transition: TRANSITIONS.fadeIn,
                  border: 'none',
                  padding: 0,
                  cursor: 'default',
                }}
                aria-label={`${member.name}${member.department ? `, ${member.department}` : ''}`}
              >
                <img src={member.imageSrc} alt={member.name} draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: SPACING.xxl }}>
          <div style={{ height: '16px', display: 'flex', alignItems: 'center' }}>
            {hoveredMember && (
              <p
                style={{
                  fontSize: TYPOGRAPHY.fontSize.base,
                  color: COLORS.text.primary,
                  fontWeight: TYPOGRAPHY.fontWeight.normal,
                  letterSpacing: TYPOGRAPHY.letterSpacing.base,
                  lineHeight: '1.4',
                  margin: 0,
                }}
              >
                {hoveredMember.name}
                {hoveredMember.department && <span style={{ color: COLORS.text.primary }}> / {hoveredMember.department}</span>}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
