import React, { useState, useEffect, useRef, useMemo } from 'react';
import { LAYOUT, SPACING } from '../../constants/theme';
import { PROJECT_ASSETS } from '../../constants/assets';
import { getFadeInStyles } from '../../utils/animations';
import { TRANSITIONS, TRANSFORMS, ANIMATION_DELAYS } from '../../constants/animations';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useProjectPreload } from '../../hooks/useProjectPreload';
import { Video } from '../Video/Video';
import { ProjectImage } from '../ProjectImage/ProjectImage';
import { LogoSVG } from '../Logo/LogoSVG';
import { Text } from '../UI/Text';

const SHOW_PIXEL_SECTION = false; // Toggle when re-enabling the Pixel work section

export interface WorkContentProps {
  isMobile: boolean;
  projectsRef: React.MutableRefObject<HTMLElement | null>;
  activeTab: 'work' | 'about' | 'ai' | 'contact';
  setActiveProjectName: React.Dispatch<React.SetStateAction<string | null>>;
  isNavCompact: boolean;
  navRef: React.RefObject<HTMLElement | null>;
  onProjectMediaClick: (sectionId: 'gemini' | 'pixel' | 'games' | 'chromebook' | 'polk') => void;
}

export function WorkContent({
  isMobile,
  projectsRef,
  activeTab,
  setActiveProjectName,
  isNavCompact,
  navRef,
  onProjectMediaClick,
}: WorkContentProps) {
  const [heroRef, heroVisible] = useScrollAnimation(activeTab);
  const [firstHeroImageVisible, setFirstHeroImageVisible] = useState(false);

  const googleProjectRef = useRef<HTMLElement | null>(null);
  const pixelProjectRef = useRef<HTMLElement | null>(null);
  const gamesProjectRef = useRef<HTMLElement | null>(null);
  const chromebookProjectRef = useRef<HTMLElement | null>(null);
  const polkProjectRef = useRef<HTMLElement | null>(null);

  const projectEntries = useMemo(() => {
    const entries: Array<{ id: 'gemini' | 'games' | 'pixel' | 'chromebook' | 'polk'; ref: typeof googleProjectRef }> = [
      { id: 'gemini', ref: googleProjectRef },
      { id: 'games', ref: gamesProjectRef },
    ];
    if (SHOW_PIXEL_SECTION) {
      entries.push({ id: 'pixel', ref: pixelProjectRef });
    }
    entries.push(
      { id: 'chromebook', ref: chromebookProjectRef },
      { id: 'polk', ref: polkProjectRef },
    );
    return entries;
  }, [googleProjectRef, gamesProjectRef, pixelProjectRef, chromebookProjectRef, polkProjectRef]);

  const projectVisibleStates = useProjectPreload(
    projectEntries.map((entry) => entry.ref),
    activeTab
  );

  const projectVisibilityMap = useMemo(
    () =>
      projectEntries.reduce<Record<string, boolean>>((acc, entry, index) => {
        acc[entry.id] = projectVisibleStates[index] ?? false;
        return acc;
      }, {}),
    [projectEntries, projectVisibleStates]
  );

  const googleVisible = projectVisibilityMap.gemini ?? false;
  const gamesVisible = projectVisibilityMap.games ?? false;
  const pixelVisible = SHOW_PIXEL_SECTION ? projectVisibilityMap.pixel ?? false : false;
  const chromebookVisible = projectVisibilityMap.chromebook ?? false;
  const polkVisible = projectVisibilityMap.polk ?? false;

  useEffect(() => {
    setFirstHeroImageVisible(false);
    const timer = setTimeout(() => setFirstHeroImageVisible(true), 100);
    return () => clearTimeout(timer);
  }, [activeTab]);

  useEffect(() => {
    if (isMobile || activeTab !== 'work') return;
    if (!isNavCompact) {
      setActiveProjectName(null);
      return;
    }
    const projects = [
      { ref: googleProjectRef, name: 'Google Gemini' },
      { ref: gamesProjectRef, name: 'The Games' },
      { ref: chromebookProjectRef, name: 'Chromebook.com' },
      { ref: polkProjectRef, name: 'Polk Audio' },
    ];
    if (SHOW_PIXEL_SECTION) {
      projects.splice(2, 0, { ref: pixelProjectRef, name: 'Pixel 10' });
    }
    let lastActiveProject: string | null = null;
    let rafId: number | null = null;
    const checkProjectOverlap = () => {
      if (!navRef?.current) {
        setActiveProjectName(null);
        return;
      }
      const navBottom = navRef.current.getBoundingClientRect().bottom;
      let activeProject: string | null = null;
      projects.forEach((p) => {
        if (p.ref.current) {
          const r = p.ref.current.getBoundingClientRect();
          if (navBottom >= r.top && navBottom <= r.bottom) activeProject = p.name;
        }
      });
      if (activeProject) {
        lastActiveProject = activeProject;
        setActiveProjectName(activeProject);
      } else if (lastActiveProject) {
        setActiveProjectName(lastActiveProject);
      } else {
        setActiveProjectName(null);
      }
    };
    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkProjectOverlap);
    };
    checkProjectOverlap();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
      setActiveProjectName(null);
    };
  }, [isMobile, activeTab, isNavCompact, navRef, setActiveProjectName]);

  useEffect(() => {
    if (!isMobile || activeTab !== 'work') {
      setActiveProjectName(null);
      return;
    }
    const projects = [
      { ref: googleProjectRef, name: 'Google Gemini' },
      { ref: gamesProjectRef, name: 'The Games' },
      { ref: chromebookProjectRef, name: 'Chromebook.com' },
      { ref: polkProjectRef, name: 'Polk Audio' },
    ];
    if (SHOW_PIXEL_SECTION) {
      projects.splice(2, 0, { ref: pixelProjectRef, name: 'Pixel 10' });
    }
    let lastActiveProject: string | null = null;
    let rafId: number | null = null;
    const checkProjectInView = () => {
      const viewportCenterY = window.innerHeight / 2;
      let activeProject: string | null = null;
      projects.forEach((p) => {
        if (p.ref.current) {
          const r = p.ref.current.getBoundingClientRect();
          if (viewportCenterY >= r.top && viewportCenterY <= r.bottom) activeProject = p.name;
        }
      });
      if (activeProject) {
        lastActiveProject = activeProject;
        setActiveProjectName(activeProject);
      } else if (lastActiveProject) {
        setActiveProjectName(lastActiveProject);
      } else {
        setActiveProjectName(null);
      }
    };
    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(checkProjectInView);
    };
    checkProjectInView();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
      setActiveProjectName(null);
    };
  }, [isMobile, activeTab, setActiveProjectName]);

  const getProjectClickableContainerProps = (sectionId: 'gemini' | 'pixel' | 'games' | 'chromebook' | 'polk') => {
    // Always include data-tp-project-media so cursor luminance can find work tiles (and use 0.3 fallback when sampling fails)
    const base = { 'data-tp-project-media': sectionId };
    if (!isMobile && !isNavCompact) return base;
    return {
      ...base,
      role: 'button' as const,
      tabIndex: 0,
      onClick: () => onProjectMediaClick(sectionId),
      onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onProjectMediaClick(sectionId);
        }
      },
      'aria-label': 'Open project info',
    };
  };

  const preloadedVideoStyle = (visible: boolean) =>
    visible
      ? { opacity: 1 as const, transform: TRANSFORMS.slideUp.visible, transition: 'none' as const }
      : {
          opacity: 0 as const,
          transform: TRANSFORMS.slideUp.hidden,
          transition: TRANSITIONS.fadeIn,
        };

  return (
    <>
      <section
        ref={heroRef}
        style={{
          height: isMobile ? LAYOUT.hero.height.mobile : LAYOUT.hero.height.desktop,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          marginBottom: LAYOUT.grid.gap,
          ...getFadeInStyles(heroVisible),
        }}
      >
        <Text variant="muted" style={{ paddingTop: isMobile ? SPACING.md : 0 }}>
          A strategy and design company<br />
          built to move brands forward.
        </Text>
        <div style={{ width: '100%', display: 'flex', alignItems: 'flex-end' }}>
          <LogoSVG />
        </div>
      </section>

      <div>
        <section
          ref={(el: HTMLElement | null) => {
            googleProjectRef.current = el;
            if (projectsRef && projectsRef.current !== el) {
              (projectsRef as React.MutableRefObject<HTMLElement | null>).current = el;
            }
          }}
          data-project-section="gemini"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: LAYOUT.grid.gap,
          }}
        >
          <Video
            key={isMobile ? 'gemini-hero-mobile' : 'gemini-hero-desktop'}
            loadImmediately={googleVisible}
            src={isMobile ? PROJECT_ASSETS.gemini.hero.mobile : PROJECT_ASSETS.gemini.hero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.gemini.hero.webm.mobile : PROJECT_ASSETS.gemini.hero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.gemini.hero.poster.mobile : PROJECT_ASSETS.gemini.hero.poster.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('gemini')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...getFadeInStyles(firstHeroImageVisible),
            }}
          />
          <Video
            loadImmediately={googleVisible}
            src={PROJECT_ASSETS.gemini.left.video}
            webmSrc={PROJECT_ASSETS.gemini.left.webm}
            poster={PROJECT_ASSETS.gemini.left.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('gemini')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...getFadeInStyles(googleVisible, ANIMATION_DELAYS.short),
            }}
          />
          <Video
            loadImmediately={googleVisible}
            src={PROJECT_ASSETS.gemini.right.video}
            webmSrc={PROJECT_ASSETS.gemini.right.webm}
            poster={PROJECT_ASSETS.gemini.right.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('gemini')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...getFadeInStyles(googleVisible, ANIMATION_DELAYS.short),
            }}
          />
        </section>

        <section
          ref={(el: HTMLElement | null) => { gamesProjectRef.current = el; }}
          data-project-section="games"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: LAYOUT.grid.gap,
            marginTop: LAYOUT.grid.gap,
          }}
        >
          <Video
            key={isMobile ? 'games-hero-mobile' : 'games-hero-desktop'}
            loadImmediately={gamesVisible}
            src={isMobile ? PROJECT_ASSETS.games.hero.mobile : PROJECT_ASSETS.games.hero.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('games')}
            style={{
              width: '100%',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(gamesVisible),
            }}
          />
          {!isMobile && (
            <Video
              loadImmediately={gamesVisible}
              src={PROJECT_ASSETS.games.large2}
              aspectRatio="1260 / 710"
              containerProps={getProjectClickableContainerProps('games')}
              style={{
                width: '100%',
                cursor: !isNavCompact ? undefined : 'pointer',
                ...preloadedVideoStyle(gamesVisible),
              }}
            />
          )}
          <Video
            key={isMobile ? 'games-large3-mobile' : 'games-large3-desktop'}
            loadImmediately={gamesVisible}
            src={isMobile ? PROJECT_ASSETS.games.large3.mobile : PROJECT_ASSETS.games.large3.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('games')}
            style={{
              width: '100%',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(gamesVisible),
            }}
          />
          <Video
            key={isMobile ? 'games-large4-mobile' : 'games-large4-desktop'}
            loadImmediately={gamesVisible}
            src={isMobile ? PROJECT_ASSETS.games.large4.mobile : PROJECT_ASSETS.games.large4.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('games')}
            style={{
              width: '100%',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(gamesVisible),
            }}
          />
        </section>

        {SHOW_PIXEL_SECTION && (
          <section
            ref={(el: HTMLElement | null) => {
              pixelProjectRef.current = el;
            }}
            data-project-section="pixel"
            style={{
              display: 'grid',
              gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
              gap: LAYOUT.grid.gap,
              marginTop: LAYOUT.grid.gap,
            }}
          >
            <ProjectImage
              key={isMobile ? 'pixel-hero-mobile' : 'pixel-hero-desktop'}
              src={isMobile ? PROJECT_ASSETS.pixel.hero.mobile : PROJECT_ASSETS.pixel.hero.desktop}
              aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
              loadImmediately={pixelVisible}
              containerProps={getProjectClickableContainerProps('pixel')}
              style={{
                gridColumn: isMobile ? '1' : '1 / -1',
                cursor: isMobile || !isNavCompact ? undefined : 'pointer',
                ...preloadedVideoStyle(pixelVisible),
              }}
            />
            <ProjectImage
              src={PROJECT_ASSETS.pixel.left}
              aspectRatio="625 / 710"
              loadImmediately={pixelVisible}
              containerProps={getProjectClickableContainerProps('pixel')}
              style={{ cursor: isMobile || !isNavCompact ? undefined : 'pointer', ...preloadedVideoStyle(pixelVisible) }}
            />
            <ProjectImage
              src={PROJECT_ASSETS.pixel.right}
              aspectRatio="625 / 710"
              loadImmediately={pixelVisible}
              containerProps={getProjectClickableContainerProps('pixel')}
              style={{ cursor: isMobile || !isNavCompact ? undefined : 'pointer', ...preloadedVideoStyle(pixelVisible) }}
            />
            <ProjectImage
              key={isMobile ? 'pixel-large-mobile' : 'pixel-large-desktop'}
              src={isMobile ? PROJECT_ASSETS.pixel.large.mobile : PROJECT_ASSETS.pixel.large.desktop}
              aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
              loadImmediately={pixelVisible}
              containerProps={getProjectClickableContainerProps('pixel')}
              style={{
                gridColumn: isMobile ? '1' : '1 / -1',
                cursor: isMobile || !isNavCompact ? undefined : 'pointer',
                ...preloadedVideoStyle(pixelVisible),
              }}
            />
          </section>
        )}

        <section
          ref={(el: HTMLElement | null) => { chromebookProjectRef.current = el; }}
          data-project-section="chromebook"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: LAYOUT.grid.gap,
            marginTop: LAYOUT.grid.gap,
          }}
        >
          <Video
            key={isMobile ? 'chromebook-hero-mobile' : 'chromebook-hero-desktop'}
            loadImmediately={chromebookVisible}
            src={isMobile ? PROJECT_ASSETS.chromebook.hero.mobile : PROJECT_ASSETS.chromebook.hero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.chromebook.hero.webm.mobile : PROJECT_ASSETS.chromebook.hero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.chromebook.hero.poster.mobile : PROJECT_ASSETS.chromebook.hero.poster.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(chromebookVisible),
            }}
          />
          <Video
            loadImmediately={chromebookVisible}
            src={PROJECT_ASSETS.chromebook.left.video}
            webmSrc={PROJECT_ASSETS.chromebook.left.webm}
            poster={PROJECT_ASSETS.chromebook.left.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{ cursor: isMobile || !isNavCompact ? undefined : 'pointer', ...preloadedVideoStyle(chromebookVisible) }}
          />
          <Video
            loadImmediately={chromebookVisible}
            src={PROJECT_ASSETS.chromebook.right.video}
            webmSrc={PROJECT_ASSETS.chromebook.right.webm}
            poster={PROJECT_ASSETS.chromebook.right.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{ cursor: isMobile || !isNavCompact ? undefined : 'pointer', ...preloadedVideoStyle(chromebookVisible) }}
          />
          <Video
            key={isMobile ? 'chromebook-gaming-hero-mobile' : 'chromebook-gaming-hero-desktop'}
            loadImmediately={chromebookVisible}
            src={isMobile ? PROJECT_ASSETS.chromebook.gamingHero.mobile : PROJECT_ASSETS.chromebook.gamingHero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.chromebook.gamingHero.webm.mobile : PROJECT_ASSETS.chromebook.gamingHero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.chromebook.gamingHero.poster.mobile : PROJECT_ASSETS.chromebook.gamingHero.poster.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(chromebookVisible),
            }}
          />
          <Video
            loadImmediately={chromebookVisible}
            src={PROJECT_ASSETS.chromebook.gamingLeft.video}
            webmSrc={PROJECT_ASSETS.chromebook.gamingLeft.webm}
            poster={PROJECT_ASSETS.chromebook.gamingLeft.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{ cursor: isMobile || !isNavCompact ? undefined : 'pointer', ...preloadedVideoStyle(chromebookVisible) }}
          />
          <Video
            loadImmediately={chromebookVisible}
            src={PROJECT_ASSETS.chromebook.gamingRight.video}
            webmSrc={PROJECT_ASSETS.chromebook.gamingRight.webm}
            poster={PROJECT_ASSETS.chromebook.gamingRight.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{ cursor: isMobile || !isNavCompact ? undefined : 'pointer', ...preloadedVideoStyle(chromebookVisible) }}
          />
        </section>

        <section
          ref={(el: HTMLElement | null) => { polkProjectRef.current = el; }}
          data-project-section="polk"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: LAYOUT.grid.gap,
            marginTop: LAYOUT.grid.gap,
            opacity: polkVisible ? 1 : 0,
            transform: polkVisible ? TRANSFORMS.slideUp.visible : TRANSFORMS.slideUp.hidden,
            transition: polkVisible ? 'none' : TRANSITIONS.fadeIn,
          }}
        >
          <Video
            key={isMobile ? 'polk-hero-mobile' : 'polk-hero-desktop'}
            loadImmediately={polkVisible}
            src={isMobile ? PROJECT_ASSETS.polk.hero.mobile : PROJECT_ASSETS.polk.hero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.polk.hero.webm.mobile : PROJECT_ASSETS.polk.hero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.polk.hero.poster.mobile : PROJECT_ASSETS.polk.hero.poster.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('polk')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
            }}
          />
          <Video
            loadImmediately={polkVisible}
            src={PROJECT_ASSETS.polk.left.video}
            webmSrc={PROJECT_ASSETS.polk.left.webm}
            poster={PROJECT_ASSETS.polk.left.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('polk')}
            style={{ cursor: isMobile || !isNavCompact ? undefined : 'pointer', ...preloadedVideoStyle(polkVisible) }}
          />
          <Video
            loadImmediately={polkVisible}
            src={PROJECT_ASSETS.polk.right.video}
            webmSrc={PROJECT_ASSETS.polk.right.webm}
            poster={PROJECT_ASSETS.polk.right.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('polk')}
            style={{ cursor: isMobile || !isNavCompact ? undefined : 'pointer', ...preloadedVideoStyle(polkVisible) }}
          />
        </section>
      </div>
    </>
  );
}
