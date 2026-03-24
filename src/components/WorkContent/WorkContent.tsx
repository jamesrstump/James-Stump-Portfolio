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

const SHOW_PIXEL_SECTION = true;

export interface WorkContentProps {
  isMobile: boolean;
  projectsRef: React.MutableRefObject<HTMLElement | null>;
  activeTab: 'work' | 'about' | 'ai' | 'contact';
  setActiveProjectName: React.Dispatch<React.SetStateAction<string | null>>;
  isNavCompact: boolean;
  navRef: React.RefObject<HTMLElement | null>;
  onProjectMediaClick: (
    sectionId: 'gemini' | 'pixel' | 'bowersWilkins' | 'chromebook' | 'selectedWork'
  ) => void;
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
  const bowersWilkinsProjectRef = useRef<HTMLElement | null>(null);
  const chromebookProjectRef = useRef<HTMLElement | null>(null);
  const selectedWorkProjectRef = useRef<HTMLElement | null>(null);

  const projectEntries = useMemo(() => {
    const entries: Array<{
      id: 'gemini' | 'pixel' | 'bowersWilkins' | 'chromebook' | 'selectedWork';
      ref: typeof googleProjectRef;
    }> = [{ id: 'gemini', ref: googleProjectRef }];
    if (SHOW_PIXEL_SECTION) {
      entries.push({ id: 'pixel', ref: pixelProjectRef });
    }
    entries.push(
      { id: 'bowersWilkins', ref: bowersWilkinsProjectRef },
      { id: 'chromebook', ref: chromebookProjectRef },
      { id: 'selectedWork', ref: selectedWorkProjectRef },
    );
    return entries;
  }, [
    googleProjectRef,
    pixelProjectRef,
    bowersWilkinsProjectRef,
    chromebookProjectRef,
    selectedWorkProjectRef,
  ]);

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
  const pixelVisible = SHOW_PIXEL_SECTION ? projectVisibilityMap.pixel ?? false : false;
  const bowersWilkinsVisible = projectVisibilityMap.bowersWilkins ?? false;
  const chromebookVisible = projectVisibilityMap.chromebook ?? false;
  const selectedWorkVisible = projectVisibilityMap.selectedWork ?? false;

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
      { ref: bowersWilkinsProjectRef, name: 'Bowers & Wilkins' },
      { ref: chromebookProjectRef, name: 'Chromebook' },
      { ref: selectedWorkProjectRef, name: 'Selected work' },
    ];
    if (SHOW_PIXEL_SECTION) {
      projects.splice(1, 0, { ref: pixelProjectRef, name: 'Google Pixel 10a' });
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
      { ref: bowersWilkinsProjectRef, name: 'Bowers & Wilkins' },
      { ref: chromebookProjectRef, name: 'Chromebook' },
      { ref: selectedWorkProjectRef, name: 'Selected work' },
    ];
    if (SHOW_PIXEL_SECTION) {
      projects.splice(1, 0, { ref: pixelProjectRef, name: 'Google Pixel 10a' });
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

  const getProjectClickableContainerProps = (
    sectionId: 'gemini' | 'pixel' | 'bowersWilkins' | 'chromebook' | 'selectedWork'
  ) => {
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

        {SHOW_PIXEL_SECTION && (
          <section
            ref={(el: HTMLElement | null) => {
              pixelProjectRef.current = el;
            }}
            data-project-section="pixel"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: LAYOUT.grid.gap,
              marginTop: LAYOUT.grid.gap,
            }}
          >
            <Video
              key={isMobile ? 'pixel-hero-mobile' : 'pixel-hero-desktop'}
              loadImmediately={pixelVisible}
              src={isMobile ? PROJECT_ASSETS.pixel.hero.mobile : PROJECT_ASSETS.pixel.hero.desktop}
              webmSrc={isMobile ? PROJECT_ASSETS.pixel.hero.webm.mobile : PROJECT_ASSETS.pixel.hero.webm.desktop}
              poster={isMobile ? PROJECT_ASSETS.pixel.hero.poster.mobile : PROJECT_ASSETS.pixel.hero.poster.desktop}
              aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
              containerProps={getProjectClickableContainerProps('pixel')}
              style={{
                width: '100%',
                cursor: isMobile || !isNavCompact ? undefined : 'pointer',
                ...preloadedVideoStyle(pixelVisible),
              }}
            />
          </section>
        )}

        <section
          ref={(el: HTMLElement | null) => {
            bowersWilkinsProjectRef.current = el;
          }}
          data-project-section="bowersWilkins"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: LAYOUT.grid.gap,
            marginTop: LAYOUT.grid.gap,
          }}
        >
          <Video
            key={isMobile ? 'bowers-hero-mobile' : 'bowers-hero-desktop'}
            loadImmediately={bowersWilkinsVisible}
            src={isMobile ? PROJECT_ASSETS.bowersWilkins.hero.mobile : PROJECT_ASSETS.bowersWilkins.hero.desktop}
            webmSrc={
              isMobile
                ? PROJECT_ASSETS.bowersWilkins.hero.webm.mobile
                : PROJECT_ASSETS.bowersWilkins.hero.webm.desktop
            }
            poster={
              isMobile
                ? PROJECT_ASSETS.bowersWilkins.hero.poster.mobile
                : PROJECT_ASSETS.bowersWilkins.hero.poster.desktop
            }
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('bowersWilkins')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              width: '100%',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(bowersWilkinsVisible),
            }}
          />
          <Video
            loadImmediately={bowersWilkinsVisible}
            src={PROJECT_ASSETS.bowersWilkins.left.video}
            webmSrc={PROJECT_ASSETS.bowersWilkins.left.webm}
            poster={PROJECT_ASSETS.bowersWilkins.left.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('bowersWilkins')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(bowersWilkinsVisible),
            }}
          />
          <ProjectImage
            loadImmediately={bowersWilkinsVisible}
            src={PROJECT_ASSETS.bowersWilkins.right.image}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('bowersWilkins')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(bowersWilkinsVisible),
            }}
          />
        </section>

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
            key={isMobile ? 'chromebook-top-mobile' : 'chromebook-top-desktop'}
            loadImmediately={chromebookVisible}
            src={isMobile ? PROJECT_ASSETS.chromebook.topHero.mobile : PROJECT_ASSETS.chromebook.topHero.desktop}
            poster={isMobile ? PROJECT_ASSETS.chromebook.topHero.poster.mobile : PROJECT_ASSETS.chromebook.topHero.poster.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              width: '100%',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(chromebookVisible),
            }}
          />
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
            key={isMobile ? 'chromebook-mid-mobile' : 'chromebook-mid-desktop'}
            loadImmediately={chromebookVisible}
            src={isMobile ? PROJECT_ASSETS.chromebook.midHero.mobile : PROJECT_ASSETS.chromebook.midHero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.chromebook.midHero.webm.mobile : PROJECT_ASSETS.chromebook.midHero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.chromebook.midHero.poster.mobile : PROJECT_ASSETS.chromebook.midHero.poster.desktop}
            aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              width: '100%',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...preloadedVideoStyle(chromebookVisible),
            }}
          />
        </section>

        <section
          ref={(el: HTMLElement | null) => { selectedWorkProjectRef.current = el; }}
          data-project-section="selectedWork"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: LAYOUT.grid.gap,
            marginTop: LAYOUT.grid.gap,
          }}
        >
          {PROJECT_ASSETS.selectedWork.items.map((item, index) => {
            if (index === 4) return null;
            if (index === 3) {
              const item3 = PROJECT_ASSETS.selectedWork.items[3];
              const item4 = PROJECT_ASSETS.selectedWork.items[4];
              return (
                <div
                  key="selected-work-3-4"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                    gap: LAYOUT.grid.gap,
                  }}
                >
                  <Video
                    key={`selected-work-3-${isMobile ? 'mobile' : 'desktop'}`}
                    loadImmediately={selectedWorkVisible}
                    src={isMobile ? item3.mobile : item3.desktop}
                    webmSrc={'webm' in item3 && item3.webm ? (isMobile ? item3.webm.mobile : item3.webm.desktop) : undefined}
                    poster={'poster' in item3 && item3.poster ? (isMobile ? item3.poster.mobile : item3.poster.desktop) : undefined}
                    aspectRatio="625 / 710"
                    containerProps={getProjectClickableContainerProps('selectedWork')}
                    style={{
                      cursor: isMobile || !isNavCompact ? undefined : 'pointer',
                      ...preloadedVideoStyle(selectedWorkVisible),
                    }}
                  />
                  <Video
                    key={`selected-work-4-${isMobile ? 'mobile' : 'desktop'}`}
                    loadImmediately={selectedWorkVisible}
                    src={isMobile ? item4.mobile : item4.desktop}
                    webmSrc={'webm' in item4 && item4.webm ? (isMobile ? item4.webm.mobile : item4.webm.desktop) : undefined}
                    poster={'poster' in item4 && item4.poster ? (isMobile ? item4.poster.mobile : item4.poster.desktop) : undefined}
                    aspectRatio="625 / 710"
                    containerProps={getProjectClickableContainerProps('selectedWork')}
                    style={{
                      cursor: isMobile || !isNavCompact ? undefined : 'pointer',
                      ...preloadedVideoStyle(selectedWorkVisible),
                    }}
                  />
                </div>
              );
            }
            return (
              <Video
                key={`selected-work-${index}-${isMobile ? 'mobile' : 'desktop'}`}
                loadImmediately={selectedWorkVisible}
                src={isMobile ? item.mobile : item.desktop}
                webmSrc={'webm' in item && item.webm ? (isMobile ? item.webm.mobile : item.webm.desktop) : undefined}
                poster={'poster' in item && item.poster ? (isMobile ? item.poster.mobile : item.poster.desktop) : undefined}
                aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
                containerProps={getProjectClickableContainerProps('selectedWork')}
                style={{
                  width: '100%',
                  cursor: isMobile || !isNavCompact ? undefined : 'pointer',
                  ...preloadedVideoStyle(selectedWorkVisible),
                }}
              />
            );
          })}
        </section>
      </div>
    </>
  );
}
