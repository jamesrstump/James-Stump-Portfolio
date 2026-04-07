import React, { useState, useMemo, useEffect, useRef } from 'react';
import { BORDER_RADIUS, COLORS, LAYOUT, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { ABOUT_ASSETS, PARTNER_LOGOS, TEAM_PHOTOS } from '../../constants/assets';
import { TEAM_MEMBERS, TeamMember } from '../../constants/team';
import { getFadeInStyles } from '../../utils/animations';
import { TRANSITIONS, TRANSFORMS, ANIMATION_DELAYS, TAB_TRANSITION_MS, SERVICES_ANIMATION_MS } from '../../constants/animations';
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
  const [servicesTab, setServicesTab] = useState<'plan' | 'aiShift'>('plan');
  const [isServicesTransitioning, setIsServicesTransitioning] = useState(false);
  const [servicesHeight, setServicesHeight] = useState<number | null>(null);
  const servicesOuterRef = useRef<HTMLDivElement | null>(null);
  const servicesInnerRef = useRef<HTMLDivElement | null>(null);
  const servicesTabBarRef = useRef<HTMLDivElement | null>(null);
  const [showServicesContent, setShowServicesContent] = useState(true);
  const [indicatorStyle, setIndicatorStyle] = useState<{ left: number; width: number } | null>(null);

  const handleServicesTabClick = (tab: 'plan' | 'aiShift') => {
    if (tab === servicesTab) return;

    const fadeDuration = SERVICES_ANIMATION_MS.fade;
    const heightDuration = SERVICES_ANIMATION_MS.height;
    const fadeInDelay = SERVICES_ANIMATION_MS.fadeInDelay;

    setIsServicesTransitioning(true);
    setShowServicesContent(false);

    // 1) Fade out current content
    setTimeout(() => {
      // 2) Switch tab and let height adjust based on new content
      setServicesTab(tab);
    }, fadeDuration);

    // 3) Fade in new content after height has mostly adjusted
    setTimeout(() => {
      setShowServicesContent(true);
    }, fadeDuration + fadeInDelay);

    // 4) End overall transition
    setTimeout(() => {
      setIsServicesTransitioning(false);
    }, fadeDuration + heightDuration);
  };

  const isServicesTabContentVisible = servicesVisible && showServicesContent;

  const teamMembers = useMemo(
    () =>
      TEAM_MEMBERS.filter((member) => !member.hidden).map((member) => ({
        ...member,
        imageSrc: TEAM_PHOTOS[member.imageKey],
      })),
    []
  );

  const partnersOpacity = partnersVisible ? 1 : 0;
  const teamOpacity = teamVisible ? 1 : 0;
  const belowSectionsTransform =
    isMobile && isServicesTransitioning ? 'translateY(10px)' : 'translateY(0)';
  const belowSectionsTransition = isMobile
    ? 'opacity 0.3s ease, transform 0.3s ease'
    : 'opacity 0.3s ease';

  useEffect(() => {
    if (servicesInnerRef.current) {
      const nextHeight = servicesInnerRef.current.scrollHeight + 8;
      setServicesHeight(nextHeight);
    }
  }, [servicesTab, isMobile]);

  const updateTabIndicator = () => {
    const bar = servicesTabBarRef.current;
    if (!bar) return;
    const index = servicesTab === 'plan' ? 0 : 1;
    const tabEl = bar.children[index] as HTMLElement | undefined;
    if (tabEl) {
      setIndicatorStyle({ left: tabEl.offsetLeft, width: tabEl.offsetWidth });
    }
  };

  useEffect(() => {
    const raf = requestAnimationFrame(updateTabIndicator);
    return () => cancelAnimationFrame(raf);
  }, [servicesTab]);

  useEffect(() => {
    const onResize = () => updateTabIndicator();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [servicesTab]);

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
            maxWidth: '632px',
            paddingTop: isMobile ? SPACING.md : 0,
            whiteSpace: 'pre-wrap',
          }}
        >
          {`We work where the future is still being figured out. Working with global brands to shape their next move. We bring candor when it matters, show up when it counts, and hold the space between ambition and reality — where the real work happens.`}
        </p>
        <Video
          key={isMobile ? 'about-hero-mobile' : 'about-hero-desktop'}
          src={isMobile ? ABOUT_ASSETS.hero.mobile : ABOUT_ASSETS.hero.desktop}
          webmSrc={isMobile ? ABOUT_ASSETS.hero.webm.mobile : ABOUT_ASSETS.hero.webm.desktop}
          poster={isMobile ? ABOUT_ASSETS.hero.poster.mobile : ABOUT_ASSETS.hero.poster.desktop}
          aspectRatio={isMobile ? '625 / 710' : '945 / 533'}
          loadImmediately={true}
          loop={false}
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
            maxWidth: '472px',
          }}
        >
          {`Marketing leaders come to us at inflection points — new products, new pressures, new possibilities. We provide outside-in honest counsel that's bold enough to believe in and sharp enough to act on.`}
        </p>
        <div
          ref={servicesTabBarRef}
          style={{
            position: 'relative',
            display: 'flex',
            gap: SPACING.lg,
            marginTop: isMobile ? SPACING.xl : SPACING.xxl,
            paddingBottom: SPACING.xs,
          }}
        >
          {(['plan', 'aiShift'] as const).map((tab) => {
            const label = tab === 'plan' ? 'Brand Experience' : 'AI Strategy';
            const isActive = servicesTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => handleServicesTabClick(tab)}
                onMouseEnter={(event) => {
                  if (!isActive) {
                    (event.currentTarget.firstElementChild as HTMLElement | null)?.style.setProperty(
                      'textDecoration',
                      'underline'
                    );
                  }
                }}
                onMouseLeave={(event) => {
                  (event.currentTarget.firstElementChild as HTMLElement | null)?.style.removeProperty('textDecoration');
                }}
                style={{
                  font: 'inherit',
                  padding: 0,
                  margin: 0,
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: COLORS.text.primary,
                  letterSpacing: TYPOGRAPHY.letterSpacing.base,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                }}
              >
                <span
                  style={{
                    fontSize: TYPOGRAPHY.fontSize.base,
                    fontWeight: TYPOGRAPHY.fontWeight.normal,
                  }}
                >
                  {label}
                </span>
              </button>
            );
          })}
          <div
            aria-hidden
            style={{
              position: 'absolute',
              bottom: 0,
              left: indicatorStyle?.left ?? 0,
              width: indicatorStyle?.width ?? 0,
              height: '1px',
              backgroundColor: COLORS.text.primary,
              transition: 'left 0.25s cubic-bezier(0.4, 0, 0.2, 1), width 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          />
        </div>
        <div
          ref={servicesOuterRef}
          style={{
            marginTop: isMobile ? SPACING.xl : SPACING.xl,
            height: isMobile && servicesHeight != null ? `${servicesHeight}px` : 'auto',
            overflow: isMobile ? 'hidden' : 'visible',
            transition: isMobile ? 'height 0.3s ease' : 'none',
          }}
        >
          <div
            ref={servicesInnerRef}
            style={{
              display: 'flex',
              flexDirection: isMobile || servicesTab === 'aiShift' ? 'column' : 'row',
              flexWrap: !isMobile && servicesTab === 'plan' ? 'wrap' : 'nowrap',
              gap: !isMobile ? '32px' : '48px',
              opacity: isServicesTabContentVisible ? 1 : 0,
              transition: 'opacity 0.3s ease 0.2s',
            }}
          >
            {servicesTab === 'plan' ? (
              <>
                <div style={{ flex: 1, maxWidth: isMobile ? '469px' : '360px', minWidth: isMobile ? undefined : '400px' }}>
                  <p
                    style={{
                      fontFamily: TYPOGRAPHY.fontFamily,
                      fontSize: TYPOGRAPHY.fontSize.base,
                      fontWeight: TYPOGRAPHY.fontWeight.medium,
                      color: '#808080',
                      letterSpacing: TYPOGRAPHY.letterSpacing.base,
                      lineHeight: '1.4',
                      margin: `0 0 ${SPACING.xl} 0`,
                    }}
                  >
                    A partner to plan your future
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <ServiceItem
                      title="Brand strategy"
                      body="Positioning, architecture, naming, and go-to-market"
                      isVisible={isServicesTabContentVisible}
                    />
                    <ServiceItem
                      title="Product strategy"
                      body="New proposition development and product innovation"
                      isVisible={isServicesTabContentVisible}
                    />
                    <ServiceItem
                      title="Experience strategy"
                      body="Defining how a brand shows up across every touchpoint"
                      isVisible={isServicesTabContentVisible}
                    />
                    <ServiceItem
                      title="Org enablement"
                      body="Organizational design, planning, and process improvement"
                      isVisible={isServicesTabContentVisible}
                    />
                  </div>
                </div>
                <div style={{ flex: 1, maxWidth: isMobile ? '469px' : '360px', minWidth: isMobile ? undefined : '400px' }}>
                  <p
                    style={{
                      fontFamily: TYPOGRAPHY.fontFamily,
                      fontSize: TYPOGRAPHY.fontSize.base,
                      fontWeight: TYPOGRAPHY.fontWeight.medium,
                      color: '#808080',
                      letterSpacing: TYPOGRAPHY.letterSpacing.base,
                      lineHeight: '1.4',
                      margin: `0 0 ${SPACING.xl} 0`,
                    }}
                  >
                    A partner to bring your brand to life
                  </p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    <ServiceItem
                      title="Creative concepting"
                      body="Ideas that define what a brand could be and do next"
                      isVisible={isServicesTabContentVisible}
                    />
                    <ServiceItem
                      title="Brand identity & design"
                      body="Design systems, go-to-market toolkits, and campaign assets"
                      isVisible={isServicesTabContentVisible}
                    />
                    <ServiceItem
                      title="Experience prototyping"
                      body="Rapid build-and-test of new concepts before you commit"
                      isVisible={isServicesTabContentVisible}
                    />
                    <ServiceItem
                      title="Customer experience design"
                      body="Digital, product, and physical retail design"
                      isVisible={isServicesTabContentVisible}
                    />
                  </div>
                </div>
              </>
            ) : (
              <div style={{ flex: 1, maxWidth: isMobile ? '469px' : '720px' }}>
                <p
                  style={{
                    fontFamily: TYPOGRAPHY.fontFamily,
                    fontSize: TYPOGRAPHY.fontSize.base,
                    fontWeight: TYPOGRAPHY.fontWeight.medium,
                    color: '#808080',
                    letterSpacing: TYPOGRAPHY.letterSpacing.base,
                    lineHeight: '1.4',
                    margin: `0 0 ${SPACING.xl} 0`,
                  }}
                >
                  A partner to navigate the AI shift
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <ServiceItem
                    title="Strategy and focus"
                    body="Opportunity mapping, use-case prioritization, tactical roadmapping"
                    isVisible={isServicesTabContentVisible}
                  />
                  <ServiceItem
                    title="Enablement"
                    body="Leadership fluency, practical team training, cultural readiness"
                    isVisible={isServicesTabContentVisible}
                  />
                  <ServiceItem
                    title="Experience design"
                    body="New AI propositions, interaction logic and user flows"
                    isVisible={isServicesTabContentVisible}
                  />
                  <ServiceItem
                    title="Visioning"
                    body='Painting the "north star" to give clarity on why the shift matters'
                    isVisible={isServicesTabContentVisible}
                  />
                </div>
              </div>
            )}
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
          opacity: partnersOpacity,
          transform: belowSectionsTransform,
          transition: belowSectionsTransition,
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
          {PARTNER_LOGOS.map((partner, i) => {
            const imgWidth =
              'imageWidthPx' in partner && typeof partner.imageWidthPx === 'number'
                ? `${partner.imageWidthPx}px`
                : 'auto';
            return (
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
                style={{ height: '100%', width: imgWidth, objectFit: 'contain', display: 'block' }}
              />
            </div>
            );
          })}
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
          opacity: teamOpacity,
          transform: belowSectionsTransform,
          transition: belowSectionsTransition,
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
