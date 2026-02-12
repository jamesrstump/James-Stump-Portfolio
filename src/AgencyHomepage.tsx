import React, { useState, useEffect, useRef, useMemo } from 'react';
import { BREAKPOINTS, COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, LAYOUT } from './constants/theme';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import { getFadeInSmallStyles } from './utils/animations';
import { TRANSITIONS, ANIMATION_TIMINGS, ANIMATION_EASING, TAB_TRANSITION_MS } from './constants/animations';
import { ProjectInfoOverlay } from './components/ProjectInfoOverlay/ProjectInfoOverlay';
import { CustomCursor } from './components/CustomCursor/CustomCursor';
import { Footer } from './components/Footer/Footer';
import { NavTab } from './components/Navigation/NavTab';
import { WorkContent } from './components/WorkContent/WorkContent';
import { AboutContent } from './components/AboutContent/AboutContent';
import { AIContent } from './components/AIContent/AIContent';

export type TabId = 'work' | 'about' | 'ai' | 'contact';

function getTabFromPath(): TabId {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '') || '/';
  const pathname = window.location.pathname;
  const pathWithoutBase = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const segment = pathWithoutBase.replace(/^\/|\/$/g, '').split('/')[0]?.toLowerCase() || '';
  if (segment === 'about' || segment === 'contact' || segment === 'ai') return segment;
  return 'work';
}

function getPathForTab(tab: TabId): string {
  const rawBase = (import.meta.env.BASE_URL || '/').replace(/\/$/, '');
  const base = rawBase || '/';
  if (tab === 'work') return base;
  return base === '/' ? `/${tab}` : `${base}/${tab}`;
}

const PROJECT_SECTION_NAMES: Record<'gemini' | 'pixel' | 'games' | 'chromebook' | 'polk', string> = {
  gemini: 'Google Gemini',
  pixel: 'Pixel 10',
  games: 'The Games',
  chromebook: 'Chromebook.com',
  polk: 'Polk Audio',
};

export default function AgencyHomepage() {
  const [activeTab, setActiveTab] = useState<TabId>(getTabFromPath);
  const [contactDropdownOpen, setContactDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeProjectName, setActiveProjectName] = useState<string | null>(null);
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isNavCompact, setIsNavCompact] = useState(false);
  const [hoveredNavTab, setHoveredNavTab] = useState<TabId | null>(null);
  const [navBottomPosition, setNavBottomPosition] = useState(20);
  const [hoveredEmail, setHoveredEmail] = useState<'hello' | 'careers' | null>(null);
  const projectsRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const contactRef = useRef<HTMLDivElement | null>(null);
  const contactButtonRef = useRef<HTMLButtonElement | null>(null);
  const mobileNavRef = useRef<HTMLElement | null>(null);
  const footerRef = useRef<HTMLElement | null>(null);
  const isClosingContactRef = useRef(false);

  const projectInfoOverlayRef = useRef<HTMLDivElement | null>(null);
  const [projectInfoOpen, setProjectInfoOpen] = useState(false);
  const [contactTabWidthPx, setContactTabWidthPx] = useState<number | null>(null);
  const [projectOverlayTopPx, setProjectOverlayTopPx] = useState<number>(10);

  // Sync URL path with active tab so refresh keeps you on the current page
  useEffect(() => {
    const onPopState = () => {
      setActiveTab(getTabFromPath());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    // Disable browser scroll restoration to prevent unwanted scroll on refresh
    if (typeof history !== 'undefined' && 'scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }
    
    // Explicitly scroll to top on mount
    window.scrollTo({ top: 0, behavior: 'auto' });
    
    const onPageShow = () => {
      // Scroll to top on page restore (bfcache) to prevent restored scroll position
      window.scrollTo({ top: 0, behavior: 'auto' });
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

  // Close project info overlay whenever we leave Work tab (applies to both desktop and mobile).
  useEffect(() => {
    if (activeTab !== 'work') {
      setProjectInfoOpen(false);
    }
  }, [activeTab]);

  // Auto-close overlay when nav returns to full width (requirement #1).
  useEffect(() => {
    if (isMobile || activeTab !== 'work') return;
    if (!isNavCompact && projectInfoOpen) {
      setProjectInfoOpen(false);
    }
  }, [isMobile, activeTab, isNavCompact, projectInfoOpen]);

  // Mobile: close project overlay when nav starts moving up (end of page).
  useEffect(() => {
    if (!isMobile || activeTab !== 'work') return;
    if (navBottomPosition > 20 && projectInfoOpen) {
      setProjectInfoOpen(false);
    }
  }, [isMobile, activeTab, navBottomPosition, projectInfoOpen]);

  // Desktop: measure the Contact tab rendered width for the overlay width.
  useEffect(() => {
    if (isMobile) {
      setContactTabWidthPx(null);
      return;
    }
    const el = contactButtonRef.current;
    if (!el) return;

    const update = () => {
      const rect = el.getBoundingClientRect();
      setContactTabWidthPx(rect.width);
    };
    update();

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => update());
      ro.observe(el);
    }

    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('resize', update);
      if (ro) ro.disconnect();
    };
  }, [isMobile, isNavCompact, activeTab, contactDropdownOpen]);

  // Desktop: position overlay 5px below the Contact tab (matches nav tab gap), 10px from viewport bottom.
  useEffect(() => {
    if (isMobile) {
      setProjectOverlayTopPx(10);
      return;
    }
    const contactBtn = contactButtonRef.current;
    if (!contactBtn) return;

    const updatePosition = () => {
      const btn = contactButtonRef.current;
      if (!btn) return;
      const rect = btn.getBoundingClientRect();
      const newTop = Math.round(rect.bottom + 5);
      setProjectOverlayTopPx(newTop);
    };

    // Initial position
    updatePosition();

    // Observe Contact button for position changes
    let contactRo: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      contactRo = new ResizeObserver(updatePosition);
      contactRo.observe(contactBtn);
    }
    
    window.addEventListener('resize', updatePosition);
    
    return () => {
      window.removeEventListener('resize', updatePosition);
      if (contactRo) contactRo.disconnect();
    };
  }, [isMobile, isNavCompact, activeTab]);

  const handleProjectMediaClick = (sectionId: 'gemini' | 'pixel' | 'games' | 'chromebook' | 'polk') => {
    // Desktop: only allow clicks when nav is compact. Mobile: always allow clicks.
    if (activeTab !== 'work') return;
    if (!isMobile && !isNavCompact) return;

    // If it's already open, clicking anywhere outside the panel (including project media) closes it.
    // If it's closed, open the overlay (content will be driven by activeProjectName from nav bar).
    if (projectInfoOpen) {
      setProjectInfoOpen(false);
      return;
    }
    setContactDropdownOpen(false);
    setActiveProjectName(PROJECT_SECTION_NAMES[sectionId]);
    setProjectInfoOpen(true);
  };

  // Work page scroll tracking and fix: ensure scroll is at top when Work is active
  // Skip during tab transition – handleTabClick scrolls after fade-out when content is hidden
  useEffect(() => {
    if (activeTab !== 'work') return;
    if (isTransitioning) return;
    
    // Scroll to top when Work becomes active (handles initial mount and post–tab-switch)
    const raf = requestAnimationFrame(() => {
      if (window.scrollY !== 0) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    });
    
    const t = setTimeout(() => {
      if (window.scrollY !== 0) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, 100);
    
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, [activeTab, isTransitioning]);


  // Scroll listener for nav width adjustment (Desktop Work page only)
  useEffect(() => {
    if (isMobile || activeTab !== 'work') {
      setIsNavCompact(false);
      return;
    }

    const handleScroll = () => {
      if (projectsRef.current && navRef.current) {
        const projectsTop = projectsRef.current.getBoundingClientRect().top;
        const navHeight = navRef.current.getBoundingClientRect().height;
        setIsNavCompact(projectsTop <= navHeight);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobile, activeTab]);

  // Scroll listener for mobile nav position (scroll-linked movement)
  // Nav moves up when logo comes into view, pushed by the logo
  useEffect(() => {
    if (!isMobile) {
      setNavBottomPosition(20);
      return;
    }

    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }

      rafId = requestAnimationFrame(() => {
        if (!footerRef.current) {
          setNavBottomPosition(20);
          return;
        }

        const footerRect = footerRef.current.getBoundingClientRect();
        const windowHeight = window.innerHeight;
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const documentHeight = Math.max(
          document.body.scrollHeight,
          document.body.offsetHeight,
          document.documentElement.clientHeight,
          document.documentElement.scrollHeight,
          document.documentElement.offsetHeight
        );
        
        // Calculate how close we are to the bottom of the document
        // Approximate height of footer logo zone (full logo + 48px padding above and below)
        const maxScroll = documentHeight - windowHeight;
        const distanceFromBottom = maxScroll - scrollTop;
        const { logoHeightPx, maxMovementPx, bottomMinPx } = LAYOUT.mobileNav;
        
        let newPosition = bottomMinPx;
        
        if (distanceFromBottom <= logoHeightPx && distanceFromBottom >= 0) {
          const progress = 1 - (distanceFromBottom / logoHeightPx);
          newPosition = bottomMinPx + (progress * maxMovementPx);
        } else if (distanceFromBottom < 0) {
          newPosition = bottomMinPx + maxMovementPx;
        }
        
        setNavBottomPosition(newPosition);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial position

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, [isMobile, activeTab]);

  // Desktop only: cap scroll before bottom so logo sits in overscroll-reveal zone
  useEffect(() => {
    if (isMobile) return;

    let rafId: number | null = null;

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const scrollTop = window.scrollY ?? document.documentElement.scrollTop;
        const documentHeight = Math.max(
          document.body.scrollHeight,
          document.body.offsetHeight,
          document.documentElement.scrollHeight,
          document.documentElement.offsetHeight
        );
        const windowHeight = window.innerHeight;
        const maxScroll = Math.max(0, documentHeight - windowHeight);
        const maxAllowedScroll = Math.max(0, maxScroll - LAYOUT.scrollClampOffsetPx);

        if (scrollTop > maxAllowedScroll) {
          window.scrollTo(0, maxAllowedScroll);
        }
        rafId = null;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isMobile]);

  // Click outside handler to close Contact dropdown (Desktop only)
  useEffect(() => {
    if (isMobile || !contactDropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (contactRef.current && !contactRef.current.contains(event.target as Node)) {
        setContactDropdownOpen(false);
      }
    };

    // Defer adding listener so the click that opened the dropdown doesn't immediately close it
    const timeoutId = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 0);

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isMobile, contactDropdownOpen]);

  // Close Contact dropdown on scroll (Desktop only)
  useEffect(() => {
    if (isMobile || !contactDropdownOpen) {
      isClosingContactRef.current = false;
      return;
    }

    let rafId: number | null = null;
    let hasScrolled = false;

    const handleScroll = () => {
      if (isClosingContactRef.current) return;
      
      if (!hasScrolled) {
        hasScrolled = true;
        isClosingContactRef.current = true;
        
        if (rafId) {
          cancelAnimationFrame(rafId);
        }
        
        rafId = requestAnimationFrame(() => {
          setContactDropdownOpen(false);
          // Reset flag after animation completes
          setTimeout(() => {
            isClosingContactRef.current = false;
          }, TAB_TRANSITION_MS.contactCloseDelay);
        });
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      isClosingContactRef.current = false;
    };
  }, [isMobile, contactDropdownOpen]);

  const handleTabClick = (tab: TabId) => {
    if (tab === 'contact') {
      setProjectInfoOpen(false);
      setContactDropdownOpen(!contactDropdownOpen);
    } else {
      if (tab !== activeTab) {
        setIsTransitioning(true);
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setActiveTab(tab);
          window.history.replaceState(null, '', getPathForTab(tab));
          setTimeout(() => {
            setIsTransitioning(false);
          }, TAB_TRANSITION_MS.between);
        }, TAB_TRANSITION_MS.fadeOut);
      }
      setContactDropdownOpen(false);
    }
  };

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
      <CustomCursor activeTab={activeTab} projectInfoOpen={projectInfoOpen} />
      {/* Desktop Navigation */}
      {!isMobile && (
        <nav 
          ref={navRef}
          style={{
            position: 'fixed',
            top: '0',
            left: '0',
            right: '0',
            padding: isNavCompact ? LAYOUT.nav.paddingCompact : LAYOUT.nav.padding,
            display: 'flex',
            gap: LAYOUT.nav.gap,
            alignItems: 'flex-start',
            zIndex: LAYOUT.nav.zIndex,
            transition: TRANSITIONS.fast,
            overflow: 'hidden',
          }}>
          {/* Home Tab - 25% when inactive, 50% when active */}
          <button
            onMouseEnter={() => {
              setIsHoveringClickable(true);
              setHoveredNavTab('work');
            }}
            onMouseLeave={() => {
              setIsHoveringClickable(false);
              setHoveredNavTab(null);
            }}
            onClick={() => handleTabClick('work')}
            style={{
              font: 'inherit',
              boxSizing: 'border-box',
              width: activeTab === 'work' ? '50%' : '25%',
              backgroundColor: hoveredNavTab === 'work' ? COLORS.background.navHover : COLORS.background.nav,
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
              overflow: 'hidden',
              flexShrink: 0,
            }}
          >
            <span style={{
              position: 'relative',
              display: 'block',
              width: '100%',
              height: '1.4em',
              lineHeight: '1.4em',
              fontSize: TYPOGRAPHY.fontSize.base,
              fontWeight: TYPOGRAPHY.fontWeight.normal,
              color: activeTab === 'work' ? COLORS.text.primary : COLORS.text.secondary,
              letterSpacing: TYPOGRAPHY.letterSpacing.base,
            }}>
              <span style={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: !isMobile && isNavCompact && activeProjectName ? 0 : 1,
                transition: TRANSITIONS.fast,
              }}>
                Home
              </span>
              <span style={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: !isMobile && isNavCompact && activeProjectName ? 1 : 0,
                transition: TRANSITIONS.fast,
              }}>
                {activeProjectName || 'Home'}
              </span>
            </span>
          </button>

          {/* About Tab - 25% when inactive, 50% when active (same when on AI page, as AI is subsection of About) */}
          <NavTab
            label="About"
            isActive={activeTab === 'about' || activeTab === 'ai'}
            isHovered={hoveredNavTab === 'about'}
            onClick={() => handleTabClick('about')}
            onMouseEnter={() => { setIsHoveringClickable(true); setHoveredNavTab('about'); }}
            onMouseLeave={() => { setIsHoveringClickable(false); setHoveredNavTab(null); }}
            variant="desktop"
            width={activeTab === 'about' || activeTab === 'ai' ? '50%' : '25%'}
          />

          {/* Contact Tab - ALWAYS 25%; only the label is hidden when project overlay is open */}
          <div 
            ref={contactRef}
            onClick={(e) => {
              if ((e.target as HTMLElement).closest('a')) return;
              handleTabClick('contact');
            }}
            onMouseEnter={() => setIsHoveringClickable(true)}
            onMouseLeave={() => setIsHoveringClickable(false)}
            style={{ width: '25%', display: 'flex', flexDirection: 'column', cursor: 'pointer' }}
          >
            <NavTab
              label={projectInfoOpen ? 'What we did' : 'Contact'}
              isActive={false}
              isHovered={hoveredNavTab === 'contact'}
              onClick={() => {}}
              onMouseEnter={() => { setIsHoveringClickable(true); setHoveredNavTab('contact'); }}
              onMouseLeave={() => { setIsHoveringClickable(false); setHoveredNavTab(null); }}
              variant="desktop"
              width="100%"
              minHeight={LAYOUT.nav.height}
              justifyContent={contactDropdownOpen ? 'flex-start' : 'center'}
              labelAlwaysSecondary={!projectInfoOpen}
              labelUsePrimary={projectInfoOpen}
              buttonRef={contactButtonRef}
              children={
                <div style={{
                  maxHeight: contactDropdownOpen ? `${LAYOUT.contactDropdownMaxHeightPx}px` : '0',
                  opacity: contactDropdownOpen ? 1 : 0,
                  overflow: 'hidden',
                  pointerEvents: contactDropdownOpen ? 'auto' : 'none',
                  transition: `max-height ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}, opacity ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}, padding-top ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`,
                  display: 'flex',
                  flexDirection: 'column',
                  paddingTop: contactDropdownOpen ? SPACING.sm : '0',
                  width: '100%',
                }}>
                  <a 
                    onMouseEnter={() => { setIsHoveringClickable(true); setHoveredEmail('hello'); }}
                    onMouseLeave={() => { setIsHoveringClickable(false); setHoveredEmail(null); }}
                    href="mailto:hello@thisplace.com" 
                    style={{
                      display: 'block',
                      fontSize: TYPOGRAPHY.fontSize.base,
                      fontWeight: TYPOGRAPHY.fontWeight.normal,
                      letterSpacing: TYPOGRAPHY.letterSpacing.base,
                      color: hoveredEmail === 'hello' ? COLORS.text.primary : COLORS.text.secondary,
                      textDecoration: 'none',
                      marginBottom: SPACING.sm,
                      cursor: 'pointer',
                      lineHeight: '1.4',
                      transition: `color ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`,
                    }}
                  >
                    hello@thisplace.com
                  </a>
                  <a 
                    onMouseEnter={() => { setIsHoveringClickable(true); setHoveredEmail('careers'); }}
                    onMouseLeave={() => { setIsHoveringClickable(false); setHoveredEmail(null); }}
                    href="mailto:careers@thisplace.com" 
                    style={{
                      display: 'block',
                      fontSize: TYPOGRAPHY.fontSize.base,
                      fontWeight: TYPOGRAPHY.fontWeight.normal,
                      letterSpacing: TYPOGRAPHY.letterSpacing.base,
                      color: hoveredEmail === 'careers' ? COLORS.text.primary : COLORS.text.secondary,
                      textDecoration: 'none',
                      cursor: 'pointer',
                      lineHeight: '1.4',
                      transition: `color ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`,
                    }}
                  >
                    careers@thisplace.com
                  </a>
                </div>
              }
            />
          </div>
        </nav>
      )}

      {/* Desktop-only: Project info overlay (Home tab, only when nav is compact) - UPDATED */}
      {!isMobile && activeTab === 'work' && isNavCompact && (
        <>
          {/* Click-catcher behind the panel (keeps scroll working, closes on outside click) */}
          {projectInfoOpen && (
            <div
              aria-hidden
              onClick={() => setProjectInfoOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                backgroundColor: 'transparent',
                zIndex: 149,
              }}
            />
          )}

          <ProjectInfoOverlay
            ref={projectInfoOverlayRef}
            open={projectInfoOpen}
            widthPx={contactTabWidthPx}
            insetTopPx={projectOverlayTopPx}
            insetRightPx={LAYOUT.projectOverlay.insetRightPx}
            insetBottomPx={LAYOUT.projectOverlay.insetBottomPx}
            activeSectionId={activeProjectName}
            activeSectionLabel={activeProjectName}
            onClose={() => setProjectInfoOpen(false)}
          />
        </>
      )}

      {/* Mobile Bottom Navigation */}
      {isMobile && (
        <>
          {/* Contact Dropdown for Mobile - Above Nav, same transition as project overlay */}
          <div
            aria-hidden={!contactDropdownOpen}
            style={{
              position: 'fixed',
              bottom: `${navBottomPosition + LAYOUT.mobileNav.heightPx + LAYOUT.mobileNav.gapPx}px`,
              left: `${LAYOUT.projectOverlay.sidePaddingPx}px`,
              right: `${LAYOUT.projectOverlay.sidePaddingPx}px`,
              backgroundColor: COLORS.background.nav,
              backdropFilter: 'blur(20px)',
              borderRadius: BORDER_RADIUS.sm,
              padding: SPACING.contactDropdown,
              zIndex: 999,
              transform: contactDropdownOpen ? 'translateY(0)' : `translateY(calc(100% + ${LAYOUT.projectOverlay.slideOffsetPx}px))`,
              opacity: contactDropdownOpen ? 1 : 0,
              pointerEvents: contactDropdownOpen ? 'auto' : 'none',
              transition: TRANSITIONS.fadeInFast,
            }}
          >
            <a
              href="mailto:hello@thisplace.com"
              onMouseEnter={() => setHoveredEmail('hello')}
              onMouseLeave={() => setHoveredEmail(null)}
              style={{
                display: 'block',
                fontSize: TYPOGRAPHY.fontSize.base,
                fontWeight: TYPOGRAPHY.fontWeight.normal,
                letterSpacing: TYPOGRAPHY.letterSpacing.base,
                color: hoveredEmail === 'hello' ? COLORS.text.primary : COLORS.text.secondary,
                textDecoration: 'none',
                marginBottom: SPACING.md,
                cursor: 'pointer',
                lineHeight: '1.4',
                    transition: `color ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`,
              }}
            >
              hello@thisplace.com
            </a>
            <a
              href="mailto:careers@thisplace.com"
              onMouseEnter={() => setHoveredEmail('careers')}
              onMouseLeave={() => setHoveredEmail(null)}
              style={{
                display: 'block',
                fontSize: TYPOGRAPHY.fontSize.base,
                fontWeight: TYPOGRAPHY.fontWeight.normal,
                letterSpacing: TYPOGRAPHY.letterSpacing.base,
                color: hoveredEmail === 'careers' ? COLORS.text.primary : COLORS.text.secondary,
                textDecoration: 'none',
                cursor: 'pointer',
                lineHeight: '1.4',
                    transition: `color ${ANIMATION_TIMINGS.fast} ${ANIMATION_EASING.ease}`,
              }}
            >
              careers@thisplace.com
            </a>
          </div>

          {/* Mobile: Project info overlay (Home tab only) */}
          {activeTab === 'work' && (
            <>
              {/* Click-catcher behind the panel (closes on outside click) */}
              {projectInfoOpen && (
                <div
                  aria-hidden
                  onClick={() => setProjectInfoOpen(false)}
                  style={{
                    position: 'fixed',
                    inset: 0,
                    backgroundColor: 'transparent',
                    zIndex: 999,
                  }}
                />
              )}

              <ProjectInfoOverlay
                ref={projectInfoOverlayRef}
                open={projectInfoOpen}
                widthPx={null}
                insetTopPx={0}
                insetRightPx={0}
                insetBottomPx={navBottomPosition + LAYOUT.mobileNav.heightPx + LAYOUT.mobileNav.gapPx}
                activeSectionId={activeProjectName}
                activeSectionLabel={activeProjectName}
                onClose={() => setProjectInfoOpen(false)}
                isMobile={true}
                zIndex={1001}
              />
            </>
          )}

          <nav 
            ref={mobileNavRef}
            style={{
              position: 'fixed',
              bottom: `${navBottomPosition}px`,
              left: `${LAYOUT.projectOverlay.sidePaddingPx}px`,
              right: `${LAYOUT.projectOverlay.sidePaddingPx}px`,
              display: 'flex',
              gap: `${LAYOUT.mobileNav.gapPx}px`,
              zIndex: 1000,
            }}>
            <NavTab
              label={activeProjectName || 'Home'}
              isActive={activeTab === 'work'}
              isHovered={false}
              onClick={() => handleTabClick('work')}
              onMouseEnter={() => {}}
              onMouseLeave={() => {}}
              variant="mobile"
              flex={1}
            />
            <NavTab
              label="About"
              isActive={activeTab === 'about'}
              isHovered={false}
              onClick={() => handleTabClick('about')}
              onMouseEnter={() => {}}
              onMouseLeave={() => {}}
              variant="mobile"
              flex={1}
            />
            <NavTab
              label="Contact"
              isActive={false}
              isHovered={false}
              onClick={() => handleTabClick('contact')}
              onMouseEnter={() => {}}
              onMouseLeave={() => {}}
              variant="mobile"
              flex={1}
            />
          </nav>
        </>
      )}

      {/* Main Content with Transition */}
      <main style={{ 
        padding: isMobile ? LAYOUT.content.paddingMobile : LAYOUT.content.padding,
        paddingBottom: isMobile ? LAYOUT.content.paddingBottomMobile : undefined,
        // Always set paddingLeft explicitly so it resets correctly when switching tabs.
        // About page: align with left edge of About tab (nav padding + Home 25% + gap).
        // Home/Contact: use standard 10px from LAYOUT.content.padding.
        paddingLeft: !isMobile && (activeTab === 'about' || activeTab === 'ai')
          ? `calc(${SPACING.contactDropdown} + (100% - ${LAYOUT.nav.paddingPx * 2}px) * 0.25)`
          : SPACING.md,
        ...getFadeInSmallStyles(!isTransitioning),
      }}>
        {activeTab === 'work' && (
          <WorkContent
            isMobile={isMobile}
            projectsRef={projectsRef}
            activeTab={activeTab}
            setActiveProjectName={setActiveProjectName}
            isNavCompact={isNavCompact}
            navRef={navRef}
            onProjectMediaClick={handleProjectMediaClick}
          />
        )}
        {activeTab === 'about' && <AboutContent isMobile={isMobile} activeTab={activeTab} onNavigateToAI={() => handleTabClick('ai')} />}
        {activeTab === 'ai' && <AIContent isMobile={isMobile} activeTab={activeTab} onNavigateToAbout={() => handleTabClick('about')} />}
      </main>

      {/* Footer */}
      <Footer isMobile={isMobile} footerRef={footerRef} />
    </div>
  );
}

