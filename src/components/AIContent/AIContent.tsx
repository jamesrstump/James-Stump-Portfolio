import React, { useState } from 'react';
import { BORDER_RADIUS, COLORS, LAYOUT, SPACING, TYPOGRAPHY } from '../../constants/theme';
import { AI_ASSETS } from '../../constants/assets';
import { TRANSITIONS } from '../../constants/animations';
import { getFadeInStyles } from '../../utils/animations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { ProjectImage } from '../ProjectImage/ProjectImage';
import { ServiceItem } from '../UI/ServiceItem';

export interface AIContentProps {
  isMobile: boolean;
  activeTab: 'work' | 'about' | 'ai' | 'contact';
  onNavigateToAbout?: () => void;
}

const sectionHeadingStyle: React.CSSProperties = {
  fontSize: TYPOGRAPHY.fontSize.base,
  color: COLORS.text.muted,
  fontWeight: TYPOGRAPHY.fontWeight.normal,
  letterSpacing: TYPOGRAPHY.letterSpacing.base,
  lineHeight: '1.4',
  margin: 0,
};

const introParagraphStyle: React.CSSProperties = {
  ...sectionHeadingStyle,
  maxWidth: '320px',
  paddingTop: 0,
};

export function AIContent({ isMobile, activeTab, onNavigateToAbout }: AIContentProps) {
  const [heroRef, heroVisible] = useScrollAnimation(activeTab);
  const [navigateRef, navigateVisible] = useScrollAnimation(activeTab);
  const [purposeRef, purposeVisible] = useScrollAnimation(activeTab);
  const [aboutThisPlaceHovered, setAboutThisPlaceHovered] = useState(false);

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
        id="ai-introduction"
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
            ...introParagraphStyle,
            paddingTop: isMobile ? SPACING.md : 0,
          }}
        >
          We help brands harness AI where it matters most: new capabilities, new clarity, new realities.
        </p>
        <ProjectImage
          src={isMobile ? AI_ASSETS.hero.mobile : AI_ASSETS.hero.desktop}
          aspectRatio={isMobile ? '625 / 710' : '945 / 533'}
          loadImmediately={true}
          style={{ width: '100%' }}
          containerProps={{ 'data-tp-cursor-force-light': 'true' }}
        />
      </section>

      <section
        id="ai-navigate"
        ref={navigateRef}
        style={{
          gridColumn: '1 / -1',
          marginTop: SPACING.sectionGap,
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.grid.gapMedium,
          maxWidth: '400px',
          ...getFadeInStyles(navigateVisible),
        }}
      >
        <p style={{ ...sectionHeadingStyle, margin: '0 0 24px 0' }}>
          A partner to navigate the AI shift
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <ServiceItem
            title="AI strategy & focus"
            body="Opportunity mapping, use-case prioritization, tactical roadmapping"
            isVisible={navigateVisible}
          />
          <ServiceItem
            title="AI enablement"
            body="Leadership fluency, practical team training, cultural readiness"
            isVisible={navigateVisible}
          />
          <ServiceItem
            title="Product & brand strategy"
            body="New AI propositions, architecture, and go-to-market planning"
            isVisible={navigateVisible}
          />
        </div>
      </section>

      <section
        id="ai-purpose"
        ref={purposeRef}
        style={{
          gridColumn: '1 / -1',
          marginTop: SPACING.sectionGap,
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.grid.gapMedium,
          maxWidth: '400px',
          ...getFadeInStyles(purposeVisible),
        }}
      >
        <p style={{ ...sectionHeadingStyle, margin: '0 0 24px 0' }}>
          A partner to bring the vision into purpose
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <ServiceItem
            title="AI Experience Design"
            body="The Logic: Defining how the AI actually behaves. Mapping the service design, interaction logic, and user flows to ensure the technology creates genuine value, not just novelty."
            isVisible={purposeVisible}
          />
          <ServiceItem
            title="Visionary Storytelling"
            body={'The Narrative: Painting the "North Star" picture. Crafting the stories and visuals that help leadership teams visualize the future and align on why this shift matters for the brand.'}
            isVisible={purposeVisible}
          />
          <ServiceItem
            title="Experience Simulation"
            body={'The Evidence: Making the abstract tangible. Creating interactive, high-fidelity walkthroughs that "look and feel" real—allowing you to test the experience and prove its value before a single line of code is written.'}
            isVisible={purposeVisible}
          />
        </div>
        {onNavigateToAbout && (
          <div style={{ marginTop: '40px' }}>
            <button
              type="button"
              onClick={onNavigateToAbout}
              onMouseEnter={() => setAboutThisPlaceHovered(true)}
              onMouseLeave={() => setAboutThisPlaceHovered(false)}
              style={{
                font: 'inherit',
                boxSizing: 'border-box',
                backgroundColor: aboutThisPlaceHovered ? COLORS.background.navHover : COLORS.background.nav,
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
                  color: aboutThisPlaceHovered ? COLORS.text.primary : COLORS.text.secondary,
                  letterSpacing: TYPOGRAPHY.letterSpacing.base,
                }}
              >
                About This Place
              </span>
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
