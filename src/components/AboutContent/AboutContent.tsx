import React, { useState, useMemo } from 'react';
import { BORDER_RADIUS, COLORS, LAYOUT, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { ABOUT_ASSETS, PARTNER_LOGOS, TEAM_PHOTOS, TEAM_DISPLAY_ORDER } from '../../constants/assets';
import { createTeamMemberFromFilename, TeamMember } from '../../constants/team';
import { getFadeInStyles } from '../../utils/animations';
import { TRANSITIONS, TRANSFORMS, ANIMATION_DELAYS } from '../../constants/animations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { Video } from '../Video/Video';
import { ServiceItem } from '../UI/ServiceItem';

export interface AboutContentProps {
  isMobile: boolean;
  activeTab: 'work' | 'about' | 'contact';
}

export function AboutContent({ isMobile, activeTab }: AboutContentProps) {
  const [heroRef, heroVisible] = useScrollAnimation(activeTab);
  const [partnersRef, partnersVisible] = useScrollAnimation(activeTab);
  const [servicesRef, servicesVisible] = useScrollAnimation(activeTab);
  const [teamRef, teamVisible] = useScrollAnimation(activeTab);
  const [hoveredMember, setHoveredMember] = useState<TeamMember | null>(null);

  const teamMembers = useMemo(() => {
    return TEAM_DISPLAY_ORDER.map((key) => {
      const imageSrc = TEAM_PHOTOS[key];
      return createTeamMemberFromFilename(`${key}.png`, imageSrc);
    });
  }, []);

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
        gap: '10px',
        paddingBottom: '40px',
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
            maxWidth: '320px',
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
        />
      </section>

      <section
        id="services"
        ref={servicesRef}
        style={{
          gridColumn: '1 / -1',
          marginTop: SPACING.hero,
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
        <div style={{ display: 'flex', gap: '24px', marginTop: '24px' }}>
          <div style={{ flex: 1, maxWidth: '360px' }}>
            <p
              style={{
                fontSize: TYPOGRAPHY.fontSize.base,
                color: COLORS.text.muted,
                fontWeight: TYPOGRAPHY.fontWeight.normal,
                letterSpacing: TYPOGRAPHY.letterSpacing.base,
                lineHeight: '1.4',
                margin: '0 0 24px 0',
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
          </div>
          <div style={{ flex: 1, maxWidth: '360px' }}>
            <p
              style={{
                fontSize: TYPOGRAPHY.fontSize.base,
                color: COLORS.text.muted,
                fontWeight: TYPOGRAPHY.fontWeight.normal,
                letterSpacing: TYPOGRAPHY.letterSpacing.base,
                lineHeight: '1.4',
                margin: '0 0 24px 0',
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
          marginTop: SPACING.hero,
          paddingTop: SPACING.xxl,
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.grid.gapMedium,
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
            columnGap: '80px',
            rowGap: '0px',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
          }}
        >
          {PARTNER_LOGOS.map((partner, i) => (
            <div
              key={i}
              style={{
                height: '114px',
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
          marginTop: SPACING.hero,
          paddingTop: SPACING.xxl,
          display: 'flex',
          flexDirection: 'column',
          ...getFadeInStyles(teamVisible),
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <p
            style={{
              fontSize: TYPOGRAPHY.fontSize.base,
              color: COLORS.text.muted,
              fontWeight: TYPOGRAPHY.fontWeight.normal,
              letterSpacing: TYPOGRAPHY.letterSpacing.base,
              lineHeight: '1.4',
              margin: '0 0 16px 0',
            }}
          >
            Our leadership team
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', maxWidth: '620px' }}>
            {teamMembers.map((member) => (
              <button
                key={member.id}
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
                <img src={member.imageSrc} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: '40px' }}>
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
