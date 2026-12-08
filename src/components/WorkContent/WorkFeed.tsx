import React, { useState, useEffect, useRef, useMemo } from 'react';
import { LAYOUT } from '../../constants/theme';
import { PROJECT_ASSETS } from '../../constants/assets';
import { getFadeInStyles } from '../../utils/animations';
import { TRANSITIONS, TRANSFORMS, ANIMATION_DELAYS } from '../../constants/animations';
import { useProjectPreload } from '../../hooks/useProjectPreload';
import { Video } from '../Video/Video';
import { ProjectImage } from '../ProjectImage/ProjectImage';

export type WorkProjectSectionId =
  | 'gemini'
  | 'googlebook'
  | 'geminiRetail'
  | 'hargreavesLansdown'
  | 'chromebook'
  | 'chromebookGaming'
  | 'selectedWork';

export interface WorkFeedProps {
  copyId: string;
  isFirstCopy: boolean;
  /** Loop copy below primary — preload so the downward runway is not blank */
  isLoopCopy?: boolean;
  isMobile: boolean;
  activeTab: 'work' | 'about';
}

export function WorkFeed({
  copyId,
  isFirstCopy,
  isLoopCopy = false,
  isMobile,
  activeTab,
}: WorkFeedProps) {
  const [firstHeroImageVisible, setFirstHeroImageVisible] = useState(!isFirstCopy);

  const googleProjectRef = useRef<HTMLElement | null>(null);
  const googlebookProjectRef = useRef<HTMLElement | null>(null);
  const geminiRetailProjectRef = useRef<HTMLElement | null>(null);
  const hargreavesLansdownProjectRef = useRef<HTMLElement | null>(null);
  const chromebookProjectRef = useRef<HTMLElement | null>(null);
  const chromebookGamingProjectRef = useRef<HTMLElement | null>(null);
  const selectedWorkProjectRef = useRef<HTMLElement | null>(null);

  const projectEntries = useMemo(() => {
    const entries: Array<{
      id: WorkProjectSectionId;
      ref: typeof googleProjectRef;
    }> = [{ id: 'gemini', ref: googleProjectRef }];
    entries.push(
      { id: 'googlebook', ref: googlebookProjectRef },
      { id: 'geminiRetail', ref: geminiRetailProjectRef },
      { id: 'hargreavesLansdown', ref: hargreavesLansdownProjectRef },
      { id: 'chromebook', ref: chromebookProjectRef },
      { id: 'chromebookGaming', ref: chromebookGamingProjectRef },
      { id: 'selectedWork', ref: selectedWorkProjectRef },
    );
    return entries;
  }, []);

  const projectRefs = useMemo(
    () => projectEntries.map((entry) => entry.ref),
    [projectEntries],
  );

  const projectVisibleStates = useProjectPreload(
    projectRefs,
    activeTab,
    {
      deferInitialPreload: !isFirstCopy && !isLoopCopy,
      preloadAll: isLoopCopy,
    }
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
  const googlebookVisible = projectVisibilityMap.googlebook ?? false;
  const geminiRetailVisible = projectVisibilityMap.geminiRetail ?? false;
  const hargreavesLansdownVisible = projectVisibilityMap.hargreavesLansdown ?? false;
  const chromebookVisible = projectVisibilityMap.chromebook ?? false;
  const chromebookGamingVisible = projectVisibilityMap.chromebookGaming ?? false;
  const selectedWorkVisible = projectVisibilityMap.selectedWork ?? false;

  useEffect(() => {
    if (!isFirstCopy) {
      setFirstHeroImageVisible(true);
      return;
    }
    setFirstHeroImageVisible(false);
    const timer = setTimeout(() => setFirstHeroImageVisible(true), 100);
    return () => clearTimeout(timer);
  }, [activeTab, isFirstCopy]);

  const preloadedVideoStyle = (visible: boolean) =>
    visible
      ? { opacity: 1 as const, transform: TRANSFORMS.slideUp.visible, transition: 'none' as const }
      : {
          opacity: 0 as const,
          transform: TRANSFORMS.slideUp.hidden,
          transition: TRANSITIONS.fadeIn,
        };

  const keyPrefix = `${copyId}-`;

  return (
    <div data-work-feed data-feed-copy={copyId}>
      <section
        ref={(el: HTMLElement | null) => {
          googleProjectRef.current = el;
        }}
        data-project-section="gemini"
        data-project-name="Google Gemini"
        aria-label="Google Gemini"
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: LAYOUT.grid.gap,
        }}
      >
        <Video
          key={`${keyPrefix}${isMobile ? 'gemini-hero-mobile' : 'gemini-hero-desktop'}`}
          loadImmediately={googleVisible}
          src={isMobile ? PROJECT_ASSETS.gemini.hero.mobile : PROJECT_ASSETS.gemini.hero.desktop}
          webmSrc={isMobile ? PROJECT_ASSETS.gemini.hero.webm.mobile : PROJECT_ASSETS.gemini.hero.webm.desktop}
          poster={isMobile ? PROJECT_ASSETS.gemini.hero.poster.mobile : PROJECT_ASSETS.gemini.hero.poster.desktop}
          aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
          style={{
            gridColumn: isMobile ? '1' : '1 / -1',
            ...getFadeInStyles(firstHeroImageVisible),
          }}
        />
        <Video
          key={`${keyPrefix}gemini-left`}
          loadImmediately={googleVisible}
          src={PROJECT_ASSETS.gemini.left.video}
          webmSrc={PROJECT_ASSETS.gemini.left.webm}
          poster={PROJECT_ASSETS.gemini.left.poster}
          aspectRatio="625 / 710"
          style={{
            ...getFadeInStyles(googleVisible, ANIMATION_DELAYS.short),
          }}
        />
        <Video
          key={`${keyPrefix}gemini-right`}
          loadImmediately={googleVisible}
          src={PROJECT_ASSETS.gemini.right.video}
          webmSrc={PROJECT_ASSETS.gemini.right.webm}
          poster={PROJECT_ASSETS.gemini.right.poster}
          aspectRatio="625 / 710"
          style={{
            ...getFadeInStyles(googleVisible, ANIMATION_DELAYS.short),
          }}
        />
      </section>

      <section
        ref={(el: HTMLElement | null) => {
          googlebookProjectRef.current = el;
        }}
        data-project-section="googlebook"
        data-project-name="Googlebook"
        aria-label="Googlebook"
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: LAYOUT.grid.gap,
          marginTop: LAYOUT.grid.gap,
        }}
      >
        <Video
          key={`${keyPrefix}${isMobile ? 'gb-hero-mobile' : 'gb-hero-desktop'}`}
          loadImmediately={googlebookVisible}
          src={
            isMobile
              ? PROJECT_ASSETS.googlebook.hero.mobile
              : PROJECT_ASSETS.googlebook.hero.desktop
          }
          aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
          style={{
            gridColumn: isMobile ? '1' : '1 / -1',
            width: '100%',
            ...preloadedVideoStyle(googlebookVisible),
          }}
        />
        <ProjectImage
          key={`${keyPrefix}gb-left`}
          loadImmediately={googlebookVisible}
          src={PROJECT_ASSETS.googlebook.left.image}
          aspectRatio="625 / 710"
          style={{
            ...preloadedVideoStyle(googlebookVisible),
          }}
        />
        <ProjectImage
          key={`${keyPrefix}gb-right`}
          loadImmediately={googlebookVisible}
          src={PROJECT_ASSETS.googlebook.right.image}
          aspectRatio="625 / 710"
          style={{
            ...preloadedVideoStyle(googlebookVisible),
          }}
        />
        <ProjectImage
          key={`${keyPrefix}gb-row3-left`}
          loadImmediately={googlebookVisible}
          src={PROJECT_ASSETS.googlebook.row3Left.image}
          aspectRatio="625 / 710"
          style={{
            ...preloadedVideoStyle(googlebookVisible),
          }}
        />
        <Video
          key={`${keyPrefix}gb-row3-right`}
          loadImmediately={googlebookVisible}
          src={PROJECT_ASSETS.googlebook.row3Right.video}
          aspectRatio="625 / 710"
          style={{
            ...preloadedVideoStyle(googlebookVisible),
          }}
        />
      </section>

      <section
        ref={(el: HTMLElement | null) => {
          geminiRetailProjectRef.current = el;
        }}
        data-project-section="geminiRetail"
        data-project-name="Gemini Retail"
        aria-label="Gemini Retail"
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: LAYOUT.grid.gap,
          marginTop: LAYOUT.grid.gap,
        }}
      >
        <ProjectImage
          key={`${keyPrefix}${isMobile ? 'gr-hero-mobile' : 'gr-hero-desktop'}`}
          loadImmediately={geminiRetailVisible}
          src={
            isMobile
              ? PROJECT_ASSETS.geminiRetail.hero.mobile
              : PROJECT_ASSETS.geminiRetail.hero.desktop
          }
          aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
          style={{
            gridColumn: isMobile ? '1' : '1 / -1',
            width: '100%',
            ...preloadedVideoStyle(geminiRetailVisible),
          }}
        />
        <ProjectImage
          key={`${keyPrefix}gr-left`}
          loadImmediately={geminiRetailVisible}
          src={PROJECT_ASSETS.geminiRetail.left.image}
          aspectRatio="625 / 710"
          style={{
            ...preloadedVideoStyle(geminiRetailVisible),
          }}
        />
        <ProjectImage
          key={`${keyPrefix}gr-right`}
          loadImmediately={geminiRetailVisible}
          src={PROJECT_ASSETS.geminiRetail.right.image}
          aspectRatio="625 / 710"
          style={{
            ...preloadedVideoStyle(geminiRetailVisible),
          }}
        />
      </section>

      <section
        ref={(el: HTMLElement | null) => {
          hargreavesLansdownProjectRef.current = el;
        }}
        data-project-section="hargreavesLansdown"
        data-project-name="Hargreaves Lansdown"
        aria-label="Hargreaves Lansdown"
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: LAYOUT.grid.gap,
          marginTop: LAYOUT.grid.gap,
        }}
      >
        <ProjectImage
          key={`${keyPrefix}${isMobile ? 'hl-hero-mobile' : 'hl-hero-desktop'}`}
          loadImmediately={hargreavesLansdownVisible}
          src={
            isMobile
              ? PROJECT_ASSETS.hargreavesLansdown.hero.mobile
              : PROJECT_ASSETS.hargreavesLansdown.hero.desktop
          }
          aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
          style={{
            gridColumn: isMobile ? '1' : '1 / -1',
            width: '100%',
            ...preloadedVideoStyle(hargreavesLansdownVisible),
          }}
        />
        <ProjectImage
          key={`${keyPrefix}hl-left`}
          loadImmediately={hargreavesLansdownVisible}
          src={PROJECT_ASSETS.hargreavesLansdown.left.image}
          aspectRatio="625 / 710"
          style={{
            ...preloadedVideoStyle(hargreavesLansdownVisible),
          }}
        />
        <Video
          key={`${keyPrefix}hl-right`}
          loadImmediately={hargreavesLansdownVisible}
          src={PROJECT_ASSETS.hargreavesLansdown.right.video}
          aspectRatio="625 / 710"
          style={{
            ...preloadedVideoStyle(hargreavesLansdownVisible),
          }}
        />
      </section>

      <section
        ref={(el: HTMLElement | null) => {
          chromebookProjectRef.current = el;
        }}
        data-project-section="chromebook"
        data-project-name="Chromebook"
        aria-label="Chromebook"
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: LAYOUT.grid.gap,
          marginTop: LAYOUT.grid.gap,
        }}
      >
        <Video
          key={`${keyPrefix}${isMobile ? 'chromebook-hero-mobile' : 'chromebook-hero-desktop'}`}
          loadImmediately={chromebookVisible}
          src={isMobile ? PROJECT_ASSETS.chromebook.hero.mobile : PROJECT_ASSETS.chromebook.hero.desktop}
          webmSrc={isMobile ? PROJECT_ASSETS.chromebook.hero.webm.mobile : PROJECT_ASSETS.chromebook.hero.webm.desktop}
          poster={isMobile ? PROJECT_ASSETS.chromebook.hero.poster.mobile : PROJECT_ASSETS.chromebook.hero.poster.desktop}
          aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
          style={{
            gridColumn: isMobile ? '1' : '1 / -1',
            ...preloadedVideoStyle(chromebookVisible),
          }}
        />
        <Video
          key={`${keyPrefix}chromebook-left`}
          loadImmediately={chromebookVisible}
          src={PROJECT_ASSETS.chromebook.left.video}
          webmSrc={PROJECT_ASSETS.chromebook.left.webm}
          poster={PROJECT_ASSETS.chromebook.left.poster}
          aspectRatio="625 / 710"
        />
        <Video
          key={`${keyPrefix}chromebook-right`}
          loadImmediately={chromebookVisible}
          src={PROJECT_ASSETS.chromebook.right.video}
          webmSrc={PROJECT_ASSETS.chromebook.right.webm}
          poster={PROJECT_ASSETS.chromebook.right.poster}
          aspectRatio="625 / 710"
        />
      </section>

      <section
        ref={(el: HTMLElement | null) => {
          chromebookGamingProjectRef.current = el;
        }}
        data-project-section="chromebookGaming"
        data-project-name="Chromebook Gaming"
        aria-label="Chromebook Gaming"
        style={{
          display: 'grid',
          gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
          gap: LAYOUT.grid.gap,
          marginTop: LAYOUT.grid.gap,
        }}
      >
        <Video
          key={`${keyPrefix}${isMobile ? 'chromebook-gaming-hero-mobile' : 'chromebook-gaming-hero-desktop'}`}
          loadImmediately={chromebookGamingVisible}
          src={isMobile ? PROJECT_ASSETS.chromebookGaming.hero.mobile : PROJECT_ASSETS.chromebookGaming.hero.desktop}
          webmSrc={
            isMobile
              ? PROJECT_ASSETS.chromebookGaming.hero.webm.mobile
              : PROJECT_ASSETS.chromebookGaming.hero.webm.desktop
          }
          poster={
            isMobile
              ? PROJECT_ASSETS.chromebookGaming.hero.poster.mobile
              : PROJECT_ASSETS.chromebookGaming.hero.poster.desktop
          }
          aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
          style={{
            gridColumn: isMobile ? '1' : '1 / -1',
            width: '100%',
            ...preloadedVideoStyle(chromebookGamingVisible),
          }}
        />
        <Video
          key={`${keyPrefix}chromebook-gaming-left`}
          loadImmediately={chromebookGamingVisible}
          src={PROJECT_ASSETS.chromebookGaming.left.video}
          webmSrc={PROJECT_ASSETS.chromebookGaming.left.webm}
          poster={PROJECT_ASSETS.chromebookGaming.left.poster}
          aspectRatio="625 / 710"
        />
        <Video
          key={`${keyPrefix}chromebook-gaming-right`}
          loadImmediately={chromebookGamingVisible}
          src={PROJECT_ASSETS.chromebookGaming.right.video}
          webmSrc={PROJECT_ASSETS.chromebookGaming.right.webm}
          poster={PROJECT_ASSETS.chromebookGaming.right.poster}
          aspectRatio="625 / 710"
        />
      </section>

      <section
        ref={(el: HTMLElement | null) => {
          selectedWorkProjectRef.current = el;
        }}
        data-project-section="selectedWork"
        data-project-name="Polk Audio"
        aria-label="Polk Audio"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.grid.gap,
          marginTop: LAYOUT.grid.gap,
        }}
      >
        {PROJECT_ASSETS.selectedWork.items.map((item, index) => {
          if (index === 2) return null;
          if (index === 1) {
            const item1 = PROJECT_ASSETS.selectedWork.items[1];
            const item2 = PROJECT_ASSETS.selectedWork.items[2];
            return (
              <div
                key={`${keyPrefix}polk-1-2`}
                style={{
                  display: 'grid',
                  gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
                  gap: LAYOUT.grid.gap,
                }}
              >
                <Video
                  key={`${keyPrefix}polk-1-${isMobile ? 'mobile' : 'desktop'}`}
                  loadImmediately={selectedWorkVisible}
                  src={isMobile ? item1.mobile : item1.desktop}
                  webmSrc={'webm' in item1 && item1.webm ? (isMobile ? item1.webm.mobile : item1.webm.desktop) : undefined}
                  poster={'poster' in item1 && item1.poster ? (isMobile ? item1.poster.mobile : item1.poster.desktop) : undefined}
                  aspectRatio="625 / 710"
                  style={{
                    ...preloadedVideoStyle(selectedWorkVisible),
                  }}
                />
                <Video
                  key={`${keyPrefix}polk-2-${isMobile ? 'mobile' : 'desktop'}`}
                  loadImmediately={selectedWorkVisible}
                  src={isMobile ? item2.mobile : item2.desktop}
                  webmSrc={'webm' in item2 && item2.webm ? (isMobile ? item2.webm.mobile : item2.webm.desktop) : undefined}
                  poster={'poster' in item2 && item2.poster ? (isMobile ? item2.poster.mobile : item2.poster.desktop) : undefined}
                  aspectRatio="625 / 710"
                  style={{
                    ...preloadedVideoStyle(selectedWorkVisible),
                  }}
                />
              </div>
            );
          }
          return (
            <Video
              key={`${keyPrefix}polk-${index}-${isMobile ? 'mobile' : 'desktop'}`}
              loadImmediately={selectedWorkVisible}
              src={isMobile ? item.mobile : item.desktop}
              webmSrc={'webm' in item && item.webm ? (isMobile ? item.webm.mobile : item.webm.desktop) : undefined}
              poster={'poster' in item && item.poster ? (isMobile ? item.poster.mobile : item.poster.desktop) : undefined}
              aspectRatio={isMobile ? '625 / 710' : '1260 / 710'}
              style={{
                width: '100%',
                ...preloadedVideoStyle(selectedWorkVisible),
              }}
            />
          );
        })}
      </section>
    </div>
  );
}
