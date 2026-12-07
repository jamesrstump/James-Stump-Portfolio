import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { BREAKPOINTS, COLORS, TYPOGRAPHY, SPACING, LAYOUT } from './constants/theme';
import { getFadeInSmallStyles } from './utils/animations';
import { TRANSITIONS, TAB_TRANSITION_MS, ANIMATION_TIMINGS, ANIMATION_EASING } from './constants/animations';
import { Footer } from './components/Footer/Footer';
import { NavTab } from './components/Navigation/NavTab';
import { HomeNavLabel } from './components/Navigation/HomeNavLabel';
import { WorkContent } from './components/WorkContent/WorkContent';
import { AboutContent } from './components/AboutContent/AboutContent';
import { useWorkNavProject } from './hooks/useWorkNavProject';

export type TabId = 'work' | 'about';

const NAV_ACTIVE_WIDTH = '70%';
const NAV_INACTIVE_WIDTH = '30%';
const NAV_WORK_RATIO = {
  active: parseFloat(NAV_ACTIVE_WIDTH) / 100,
  inactive: parseFloat(NAV_INACTIVE_WIDTH) / 100,
} as const;

function getAboutContentPaddingLeft(workWidthRatio: number): string {
  const inset = LAYOUT.nav.paddingPx;
  return `calc(${inset}px + (100% - ${inset * 2}px) * ${workWidthRatio} + ${LAYOUT.nav.gap})`;
}

function getTabFromPath(): TabId {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '/';
  const pathname = window.location.pathname;
  const pathWithoutBase = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const segment = pathWithoutBase.replace(/^\/|\/$/g, '').split('/')[0]?.toLowerCase() || '';
  if (segment === 'about') return 'about';
  return 'work';
}

function getPathForTab(tab: TabId): string {
  const rawBase = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const base = rawBase || '/';
  if (tab === 'work') return base;
  return base === '/' ? `/${tab}` : `${base}/${tab}`;
}

export default function Homepage() {
  const [activeTab, setActiveTab] = useState<TabId>(getTabFromPath);
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.innerWidth <= BREAKPOINTS.mobile
  );
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [hoveredNavTab, setHoveredNavTab] = useState<TabId | null>(null);
  const aboutButtonRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const [aboutPaddingWorkRatio, setAboutPaddingWorkRatio] = useState<number | null>(() =>
    getTabFromPath() === 'about' ? NAV_WORK_RATIO.inactive : null
  );
  const shouldAnimateAboutPaddingRef = useRef(false);

  const { activeProjectName } = useWorkNavProject({
    enabled: activeTab === 'work',
    isMobile,
    navRef,
  });

  const showHomeProjectName = !isMobile && Boolean(activeProjectName);

  const aboutContentPaddingTop = `calc(${SPACING.md} + ${LAYOUT.nav.height} + ${SPACING.aboutContentBelowNavPx}px)`;

  useEffect(() => {
    const onPopState = () => {
      setActiveTab(getTabFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (typeof history !== 'undefined' && 'scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    // Work feed loop hook positions at Gemini; About still starts at top.
    if (getTabFromPath() !== 'work') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }

    const onPageShow = () => {
      if (getTabFromPath() !== 'work') {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('pageshow', onPageShow);
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= BREAKPOINTS.mobile);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => {
      window.removeEventListener('pageshow', onPageShow);
      window.removeEventListener('resize', checkMobile);
    };
  }, []);

  useLayoutEffect(() => {
    if (isMobile || activeTab !== 'about') {
      setAboutPaddingWorkRatio(null);
      shouldAnimateAboutPaddingRef.current = false;
      return;
    }

    if (shouldAnimateAboutPaddingRef.current) {
      shouldAnimateAboutPaddingRef.current = false;
      setAboutPaddingWorkRatio(NAV_WORK_RATIO.active);
      return;
    }

    setAboutPaddingWorkRatio(NAV_WORK_RATIO.inactive);
  }, [activeTab, isMobile]);

  useEffect(() => {
    if (isMobile || activeTab !== 'about' || aboutPaddingWorkRatio !== NAV_WORK_RATIO.active) {
      return;
    }

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setAboutPaddingWorkRatio(NAV_WORK_RATIO.inactive);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      if (raf2) cancelAnimationFrame(raf2);
    };
  }, [activeTab, isMobile, aboutPaddingWorkRatio]);

  const isAboutPaddingAtSlideStart =
    !isMobile &&
    activeTab === 'about' &&
    aboutPaddingWorkRatio === NAV_WORK_RATIO.active;

  const mainTransition = isAboutPaddingAtSlideStart
    ? TRANSITIONS.fadeInFast
    : !isMobile && activeTab === 'about'
      ? `padding-left ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}, ${TRANSITIONS.fadeInFast}`
      : TRANSITIONS.fadeInFast;

  const handleTabClick = (tab: TabId) => {
    if (tab !== activeTab) {
      if (tab === 'about') {
        shouldAnimateAboutPaddingRef.current = true;
      }
      setIsTransitioning(true);
      setTimeout(() => {
        if (tab === 'about') {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
        setActiveTab(tab);
        window.history.pushState(null, '', getPathForTab(tab));
        if (tab === 'about') {
          // Keep About content visible so the right-to-left slide reads with the tab expansion.
          setIsTransitioning(false);
        } else {
          setTimeout(() => {
            setIsTransitioning(false);
          }, TAB_TRANSITION_MS.between);
        }
      }, TAB_TRANSITION_MS.fadeOut);
    }
  };

  const pageSideInset = isMobile
    ? `${LAYOUT.projectOverlay.sidePaddingPx}px`
    : `${LAYOUT.content.sideInsetPx}px`;
  const aboutSideInset = `${LAYOUT.nav.paddingPx}px`;
  const aboutPaddingLeft = !isMobile && activeTab === 'about'
    ? getAboutContentPaddingLeft(aboutPaddingWorkRatio ?? NAV_WORK_RATIO.inactive)
    : pageSideInset;
  const aboutPaddingRight = activeTab === 'about' ? aboutSideInset : pageSideInset;

  return (
    <div style={{
      backgroundColor: COLORS.background.default,
      minHeight: '100vh',
      width: '100%',
      overflowX: 'hidden',
      fontFamily: TYPOGRAPHY.fontFamily,
      fontStyle: 'normal',
      paddingBottom: isMobile ? '0' : '0',
    }}>
      {!isMobile && (
        <nav
          ref={navRef}
          style={{
            position: 'fixed',
            top: '0',
            left: '0',
            right: '0',
            padding: LAYOUT.nav.padding,
            display: 'flex',
            gap: LAYOUT.nav.gap,
            alignItems: 'flex-start',
            zIndex: LAYOUT.nav.zIndex,
            transition: TRANSITIONS.fast,
            overflow: 'hidden',
          }}>
          <NavTab
            label={
              <HomeNavLabel
                activeProjectName={activeProjectName}
                showProjectName={showHomeProjectName}
              />
            }
            isActive={activeTab === 'work'}
            isHovered={hoveredNavTab === 'work'}
            onClick={() => handleTabClick('work')}
            onMouseEnter={() => setHoveredNavTab('work')}
            onMouseLeave={() => setHoveredNavTab(null)}
            variant="desktop"
            width={activeTab === 'work' ? NAV_ACTIVE_WIDTH : NAV_INACTIVE_WIDTH}
            position="first"
          />

          <NavTab
            label="About"
            isActive={activeTab === 'about'}
            isHovered={hoveredNavTab === 'about'}
            onClick={() => handleTabClick('about')}
            onMouseEnter={() => setHoveredNavTab('about')}
            onMouseLeave={() => setHoveredNavTab(null)}
            variant="desktop"
            width={activeTab === 'about' ? NAV_ACTIVE_WIDTH : NAV_INACTIVE_WIDTH}
            position="last"
            buttonRef={aboutButtonRef}
          />
        </nav>
      )}

      {isMobile && (
        <nav
          ref={mobileNavRef}
          style={{
            position: 'fixed',
            bottom: LAYOUT.mobileNav.bottom,
            left: `${LAYOUT.projectOverlay.sidePaddingPx + LAYOUT.mobileNav.sideInsetExtraPx}px`,
            right: `${LAYOUT.projectOverlay.sidePaddingPx + LAYOUT.mobileNav.sideInsetExtraPx}px`,
            display: 'flex',
            gap: `${LAYOUT.mobileNav.gapPx}px`,
            zIndex: 1000,
          }}>
          <NavTab
            label="Work"
            isActive={activeTab === 'work'}
            isHovered={false}
            onClick={() => handleTabClick('work')}
            onMouseEnter={() => {}}
            onMouseLeave={() => {}}
            variant="mobile"
            flex={activeTab === 'work' ? 7 : 3}
            position="first"
          />
          <NavTab
            label="About"
            isActive={activeTab === 'about'}
            isHovered={false}
            onClick={() => handleTabClick('about')}
            onMouseEnter={() => {}}
            onMouseLeave={() => {}}
            variant="mobile"
            flex={activeTab === 'about' ? 7 : 3}
            position="last"
          />
        </nav>
      )}

      <main
        ref={mainRef}
        style={{
        paddingTop:
          !isMobile && activeTab === 'about'
            ? aboutContentPaddingTop
            : isMobile && activeTab === 'about'
              ? aboutSideInset
              : isMobile
                ? '0'
                : SPACING.md,
        paddingRight: aboutPaddingRight,
        paddingBottom: isMobile ? LAYOUT.content.paddingBottomMobile : 0,
        // About page: outer-left edge of the About tab pill (via Work tab width ratio).
        paddingLeft: aboutPaddingLeft,
        ...getFadeInSmallStyles(!isTransitioning),
        transition: mainTransition,
      }}>
        {activeTab === 'work' && (
          <WorkContent isMobile={isMobile} activeTab={activeTab} />
        )}
        {activeTab === 'about' && <AboutContent isMobile={isMobile} activeTab={activeTab} />}
      </main>

      {activeTab === 'about' && <Footer isMobile={isMobile} footerRef={footerRef} />}
    </div>
  );
}
