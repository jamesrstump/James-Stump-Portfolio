import React, { useState, useEffect, useRef, useMemo } from 'react';
import { BREAKPOINTS, COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, LAYOUT } from './constants/theme';
import { PROJECT_ASSETS, ABOUT_ASSETS, PARTNER_LOGOS, TEAM_PHOTOS } from './constants/assets';
import { createTeamMemberFromFilename, shuffleArray, TeamMember } from './constants/team';
import { useScrollAnimation } from './hooks/useScrollAnimation';
import { useProjectPreload } from './hooks/useProjectPreload';
import { getFadeInStyles, getFadeInWithDelay, getFadeInSmallStyles } from './utils/animations';
import { TRANSITIONS, ANIMATION_DELAYS } from './constants/animations';
import { Video } from './components/Video/Video';
import { LogoSVG } from './components/Logo/LogoSVG';
import { Text } from './components/UI/Text';
import { ServiceItem } from './components/UI/ServiceItem';
import { BulletItem } from './components/UI/BulletItem';
import { ProjectInfoOverlay } from './components/ProjectInfoOverlay/ProjectInfoOverlay';

function getTabFromHash(): 'work' | 'about' | 'contact' {
  const hash = window.location.hash.replace(/^#/, '').toLowerCase();
  if (hash === 'about' || hash === 'contact') return hash;
  return 'work';
}

const PROJECT_SECTION_NAMES: Record<'gemini' | 'chromebook' | 'polk', string> = {
  gemini: 'Google Gemini',
  chromebook: 'Chromebook.com',
  polk: 'Polk Audio',
};

export default function AgencyHomepage() {
  const [activeTab, setActiveTab] = useState<'work' | 'about' | 'contact'>(getTabFromHash);
  const [contactDropdownOpen, setContactDropdownOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeProjectName, setActiveProjectName] = useState<string | null>(null);
  const [isHoveringClickable, setIsHoveringClickable] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isNavCompact, setIsNavCompact] = useState(false);
  const [hoveredNavTab, setHoveredNavTab] = useState<'work' | 'about' | 'contact' | null>(null);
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

  // Sync URL hash with active tab so refresh keeps you on the current page
  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(getTabFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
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

  // Desktop: position overlay 5px below the Contact tab (updates instantly, no transitions).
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

  const handleProjectMediaClick = (sectionId: 'gemini' | 'chromebook' | 'polk') => {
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
        
        const logoHeight = 200;
        const maxMovement = 140; // 20px to 160px
        
        let newPosition = 20; // Default position at bottom
        
        // Start moving nav when we're within logoHeight pixels of the bottom
        // Progress: 0 when far from bottom, 1 when at bottom (distanceFromBottom = 0)
        if (distanceFromBottom <= logoHeight && distanceFromBottom >= 0) {
          const progress = 1 - (distanceFromBottom / logoHeight);
          // Map progress to nav position (20px to 160px)
          // When at bottom (progress = 1), nav at 160px
          newPosition = 20 + (progress * maxMovement);
        } else if (distanceFromBottom < 0) {
          // At or past bottom (shouldn't happen, but handle edge case)
          newPosition = 160;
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

  // Desktop only: cap scroll ~80px before bottom so logo sits in overscroll-reveal zone
  useEffect(() => {
    if (isMobile) return;

    const SCROLL_CLAMP_OFFSET = 80;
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
        const maxAllowedScroll = Math.max(0, maxScroll - SCROLL_CLAMP_OFFSET);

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

    const handleClickOutside = (event) => {
      if (contactRef.current && !contactRef.current.contains(event.target)) {
        setContactDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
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
          }, 300);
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

  const handleTabClick = (tab: 'work' | 'about' | 'contact') => {
    if (tab === 'contact') {
      setProjectInfoOpen(false);
      setContactDropdownOpen(!contactDropdownOpen);
    } else {
      if (tab !== activeTab) {
        // Phase 1: Fade out current content (match main transition: 300ms)
        setIsTransitioning(true);

        // Phase 2: After fade-out completes, scroll to top and switch tabs
        setTimeout(() => {
          window.scrollTo({ top: 0, behavior: 'auto' });
          setActiveTab(tab);

          // Update URL hash so refresh keeps you on the current page
          const newHash = tab === 'work' ? '#work' : `#${tab}`;
          if (window.location.hash !== newHash) {
            window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}${newHash}`);
          }

          // Phase 3: Fade in new content
          setTimeout(() => {
            setIsTransitioning(false);
          }, 50);
        }, 300);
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
          }}>
          {/* Work Tab - 25% when inactive, 50% when active */}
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
                opacity: !isMobile && isNavCompact && activeProjectName && !projectInfoOpen ? 0 : 1,
                transition: 'opacity 0.3s ease',
              }}>
                Work
              </span>
              <span style={{
                position: 'absolute',
                left: 0,
                top: '50%',
                transform: 'translateY(-50%)',
                opacity: !isMobile && isNavCompact && activeProjectName && !projectInfoOpen ? 1 : 0,
                transition: 'opacity 0.3s ease',
              }}>
                {activeProjectName ? `Work: ${activeProjectName}` : 'Work'}
              </span>
            </span>
          </button>

          {/* About Tab - 25% when inactive, 50% when active */}
          <button
            onMouseEnter={() => {
              setIsHoveringClickable(true);
              setHoveredNavTab('about');
            }}
            onMouseLeave={() => {
              setIsHoveringClickable(false);
              setHoveredNavTab(null);
            }}
            onClick={() => handleTabClick('about')}
            style={{
              font: 'inherit',
              boxSizing: 'border-box',
              width: activeTab === 'about' ? '50%' : '25%',
              backgroundColor: hoveredNavTab === 'about' ? 'rgba(204, 202, 198, 0.4)' : 'rgba(239, 237, 233, 0.6)',
              backdropFilter: 'blur(20px)',
              border: 'none',
              borderRadius: '5px',
              padding: '5px 10px',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              textAlign: 'left',
              height: '30px',
              display: 'flex',
              alignItems: 'center',
            }}
          >
            <span style={{
              fontSize: '14px',
              fontWeight: '400',
              lineHeight: 1,
              color: activeTab === 'about' ? 'black' : 'rgba(0, 0, 0, 0.6)',
              letterSpacing: '-0.1px',
            }}>
              About
            </span>
          </button>

          {/* Contact Tab - ALWAYS 25%; expands inline to reveal email links */}
          <div 
            ref={contactRef}
            onMouseEnter={() => setIsHoveringClickable(true)}
            onMouseLeave={() => setIsHoveringClickable(false)}
            style={{
              width: '25%',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <button
              ref={contactButtonRef}
              onMouseEnter={() => {
                setIsHoveringClickable(true);
                setHoveredNavTab('contact');
              }}
              onMouseLeave={() => {
                setIsHoveringClickable(false);
                setHoveredNavTab(null);
              }}
              onClick={() => handleTabClick('contact')}
              style={{
                font: 'inherit',
                boxSizing: 'border-box',
                width: '100%',
                backgroundColor: hoveredNavTab === 'contact' ? 'rgba(204, 202, 198, 0.4)' : 'rgba(239, 237, 233, 0.6)',
                backdropFilter: 'blur(20px)',
                border: 'none',
                borderRadius: '5px',
                padding: '5px 10px',
                cursor: 'pointer',
                textAlign: 'left',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: contactDropdownOpen ? 'flex-start' : 'center',
                transition: 'all 0.3s ease',
                overflow: 'hidden',
                minHeight: '30px',
              }}
            >
              {/* Fixed-height row so "Contact" stays in place when box expands */}
              <div style={{
                flexShrink: 0,
                minHeight: '20px',
                display: 'flex',
                alignItems: 'center',
              }}>
                <span style={{
                  fontSize: '14px',
                  fontWeight: '400',
                  lineHeight: 1,
                  color: 'rgba(0, 0, 0, 0.6)',
                  letterSpacing: '-0.1px',
                }}>
                  Contact
                </span>
              </div>
              {/* Expand inline to reveal email links below the label */}
              <div style={{
                maxHeight: contactDropdownOpen ? '60px' : '0',
                opacity: contactDropdownOpen ? 1 : 0,
                overflow: 'hidden',
                transition: 'max-height 0.3s ease, opacity 0.3s ease, padding-top 0.3s ease',
                display: 'flex',
                flexDirection: 'column',
                paddingTop: contactDropdownOpen ? '5px' : '0',
                width: '100%',
              }}>
                <a 
                  onMouseEnter={() => {
                    setIsHoveringClickable(true);
                    setHoveredEmail('hello');
                  }}
                  onMouseLeave={() => {
                    setIsHoveringClickable(false);
                    setHoveredEmail(null);
                  }}
                  href="mailto:hello@thisplace.com" 
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '400',
                    letterSpacing: '-0.1px',
                    color: hoveredEmail === 'hello' ? '#000000' : 'rgba(0, 0, 0, 0.6)',
                    textDecoration: 'none',
                    marginBottom: '5px',
                    cursor: 'pointer',
                    lineHeight: '1.4',
                    transition: 'color 0.3s ease',
                  }}
                >
                  hello@thisplace.com
                </a>
                <a 
                  onMouseEnter={() => {
                    setIsHoveringClickable(true);
                    setHoveredEmail('careers');
                  }}
                  onMouseLeave={() => {
                    setIsHoveringClickable(false);
                    setHoveredEmail(null);
                  }}
                  href="mailto:careers@thisplace.com" 
                  style={{
                    display: 'block',
                    fontSize: '14px',
                    fontWeight: '400',
                    letterSpacing: '-0.1px',
                    color: hoveredEmail === 'careers' ? '#000000' : 'rgba(0, 0, 0, 0.6)',
                    textDecoration: 'none',
                    cursor: 'pointer',
                    lineHeight: '1.4',
                    transition: 'color 0.3s ease',
                  }}
                >
                  careers@thisplace.com
                </a>
              </div>
            </button>
          </div>
        </nav>
      )}

      {/* Desktop-only: Project info overlay (Work tab, only when nav is compact) - UPDATED */}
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
            insetRightPx={20}
            insetBottomPx={10}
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
              left: '20px',
              right: '20px',
              backgroundColor: 'rgba(239, 237, 233, 0.6)',
              backdropFilter: 'blur(20px)',
              borderRadius: '5px',
              padding: '15px',
              zIndex: 999,
              transform: contactDropdownOpen ? 'translateY(0)' : 'translateY(calc(100% + 20px))',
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
                fontSize: '14px',
                fontWeight: '400',
                letterSpacing: '-0.1px',
                color: hoveredEmail === 'hello' ? '#000000' : 'rgba(0, 0, 0, 0.6)',
                textDecoration: 'none',
                marginBottom: '10px',
                cursor: 'pointer',
                lineHeight: '1.4',
                transition: 'color 0.3s ease',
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
                fontSize: '14px',
                fontWeight: '400',
                letterSpacing: '-0.1px',
                color: hoveredEmail === 'careers' ? '#000000' : 'rgba(0, 0, 0, 0.6)',
                textDecoration: 'none',
                cursor: 'pointer',
                lineHeight: '1.4',
                transition: 'color 0.3s ease',
              }}
            >
              careers@thisplace.com
            </a>
          </div>

          {/* Mobile: Project info overlay (Work tab only) */}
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
              left: '20px',
              right: '20px',
              display: 'flex',
              gap: `${LAYOUT.mobileNav.gapPx}px`,
              zIndex: 1000,
            }}>
            <button
              onClick={() => handleTabClick('work')}
              style={{
                font: 'inherit',
                flex: 1,
                backgroundColor: 'rgba(239, 237, 233, 0.6)',
                backdropFilter: 'blur(20px)',
                border: 'none',
                borderRadius: '5px',
                padding: '12px 10px',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <span style={{
                fontSize: '14px',
                fontWeight: '400',
                color: activeTab === 'work' ? 'black' : 'rgba(0, 0, 0, 0.6)',
                letterSpacing: '-0.1px',
              }}>
                Work
              </span>
            </button>

            <button
              onClick={() => handleTabClick('about')}
              style={{
                font: 'inherit',
                flex: 1,
                backgroundColor: 'rgba(239, 237, 233, 0.6)',
                backdropFilter: 'blur(20px)',
                border: 'none',
                borderRadius: '5px',
                padding: '12px 10px',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <span style={{
                fontSize: '14px',
                fontWeight: '400',
                color: activeTab === 'about' ? 'black' : 'rgba(0, 0, 0, 0.6)',
                letterSpacing: '-0.1px',
              }}>
                About
              </span>
            </button>

            <button
              onClick={() => handleTabClick('contact')}
              style={{
                font: 'inherit',
                flex: 1,
                backgroundColor: 'rgba(239, 237, 233, 0.6)',
                backdropFilter: 'blur(20px)',
                border: 'none',
                borderRadius: '5px',
                padding: '12px 10px',
                cursor: 'pointer',
                textAlign: 'center',
              }}
            >
              <span style={{
                fontSize: '14px',
                fontWeight: '400',
                color: 'rgba(0, 0, 0, 0.6)',
                letterSpacing: '-0.1px',
              }}>
                Contact
              </span>
            </button>
          </nav>
        </>
      )}

      {/* Main Content with Transition */}
      <main style={{ 
        padding: isMobile ? LAYOUT.content.paddingMobile : LAYOUT.content.padding,
        paddingBottom: isMobile ? LAYOUT.content.paddingBottomMobile : undefined,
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
        {activeTab === 'about' && <AboutContent isMobile={isMobile} activeTab={activeTab} />}
      </main>

      {/* Footer */}
      <Footer isMobile={isMobile} footerRef={footerRef} />
    </div>
  );
}

function WorkContent({
  isMobile,
  projectsRef,
  activeTab,
  setActiveProjectName,
  isNavCompact,
  navRef,
  onProjectMediaClick,
}: {
  isMobile: boolean;
  projectsRef: React.MutableRefObject<HTMLElement | null>;
  activeTab: 'work' | 'about' | 'contact';
  setActiveProjectName: React.Dispatch<React.SetStateAction<string | null>>;
  isNavCompact: boolean;
  navRef: React.MutableRefObject<HTMLElement | null>;
  onProjectMediaClick: (sectionId: 'gemini' | 'chromebook' | 'polk') => void;
}) {
  const [heroRef, heroVisible] = useScrollAnimation(activeTab);
  const [firstHeroImageVisible, setFirstHeroImageVisible] = useState(false);
  
  // Refs for project sections (scalable approach)
  const googleProjectRef = useRef<HTMLElement | null>(null);
  const chromebookProjectRef = useRef<HTMLElement | null>(null);
  const polkProjectRef = useRef<HTMLElement | null>(null);

  // Stable array reference so useProjectPreload's effect doesn't re-run every render
  const projectRefs = useMemo(
    () => [googleProjectRef, chromebookProjectRef, polkProjectRef],
    []
  );

  // Use preload hook to automatically show next project when current becomes visible
  const projectVisibleStates = useProjectPreload(projectRefs, activeTab);
  const [googleVisible, chromebookVisible, polkVisible] = projectVisibleStates;

  // Animate first hero image immediately on mount or when tab changes
  useEffect(() => {
    setFirstHeroImageVisible(false);
    // Small delay to ensure smooth animation
    const timer = setTimeout(() => {
      setFirstHeroImageVisible(true);
    }, 100);
    return () => clearTimeout(timer);
  }, [activeTab]);

  // Scroll-based project detection based on nav bar's bottom edge position (Desktop only, when nav is compact)
  useEffect(() => {
    if (isMobile || activeTab !== 'work') return;
    if (!isNavCompact) {
      setActiveProjectName(null);
      return;
    }

    // Define projects in order (scalable - just add more entries here)
    const projects = [
      { ref: googleProjectRef, name: 'Google Gemini' },
      { ref: chromebookProjectRef, name: 'Chromebook.com' },
      { ref: polkProjectRef, name: 'Polk Audio' },
    ];

    let lastActiveProject = null;
    let rafId: number | null = null;

    const checkProjectOverlap = () => {
      if (!navRef || !navRef.current) {
        setActiveProjectName(null);
        return;
      }

      // Get nav bar's bottom edge position
      const navRect = navRef.current.getBoundingClientRect();
      const navBottom = navRect.bottom;

      // Check which project section the nav bar's bottom edge is over
      let activeProject: string | null = null;
      
      projects.forEach((project) => {
        if (project.ref.current) {
          const projectRect = project.ref.current.getBoundingClientRect();
          // Check if nav bar's bottom edge is within the project section's vertical bounds
          // Include margins/gaps in the boundaries (Option B)
          if (navBottom >= projectRect.top && navBottom <= projectRect.bottom) {
            activeProject = project.name;
          }
        }
      });

      // Sticky behavior: if no project is directly under nav, keep showing last active project
      if (activeProject) {
        lastActiveProject = activeProject;
        setActiveProjectName(activeProject);
      } else if (lastActiveProject) {
        // Keep showing last project when in gaps (sticky behavior)
        setActiveProjectName(lastActiveProject);
      } else {
        setActiveProjectName(null);
      }
    };

    const handleScroll = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(checkProjectOverlap);
    };

    // Initial check
    checkProjectOverlap();

    // Listen to scroll events
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      setActiveProjectName(null);
    };
  }, [isMobile, activeTab, isNavCompact, navRef, setActiveProjectName]);

  // Mobile: scroll-based project detection using viewport center (project name updates as you scroll)
  useEffect(() => {
    if (!isMobile || activeTab !== 'work') {
      setActiveProjectName(null);
      return;
    }

    const projects = [
      { ref: googleProjectRef, name: 'Google Gemini' },
      { ref: chromebookProjectRef, name: 'Chromebook.com' },
      { ref: polkProjectRef, name: 'Polk Audio' },
    ];

    let lastActiveProject: string | null = null;
    let rafId: number | null = null;

    const checkProjectInView = () => {
      const viewportCenterY = window.innerHeight / 2;

      let activeProject: string | null = null;
      projects.forEach((project) => {
        if (project.ref.current) {
          const projectRect = project.ref.current.getBoundingClientRect();
          if (viewportCenterY >= projectRect.top && viewportCenterY <= projectRect.bottom) {
            activeProject = project.name;
          }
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

  const getProjectClickableContainerProps = (sectionId: 'gemini' | 'chromebook' | 'polk') => {
    // Desktop: only enable clicks when nav is compact.
    // Mobile: always enable clicks.
    if (!isMobile && !isNavCompact) return undefined;
    return {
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
      'data-tp-project-media': sectionId,
    };
  };

  return (
    <>
      {/* Hero Section */}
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
        <Text
          variant="muted"
          style={{
            paddingTop: isMobile ? SPACING.md : 0,
          }}
        >
          A strategy and design company<br />
          built to move brands forward.
        </Text>

        <div style={{
          width: '100%',
          display: 'flex',
          alignItems: 'flex-end',
        }}>
          <LogoSVG />
        </div>
      </section>

      {/* Projects */}
      <div>
        {/* Showcase Grid - Google */}
        <section 
          ref={(el: HTMLElement | null) => {
            googleProjectRef.current = el;
            if (projectsRef && projectsRef.current !== el) {
              projectsRef.current = el;
            }
          }}
          data-project-section="gemini"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: LAYOUT.grid.gap,
          }}
        >
          {/* Full Width - First Hero Video */}
          <Video
            key={isMobile ? 'gemini-hero-mobile' : 'gemini-hero-desktop'}
            src={isMobile ? PROJECT_ASSETS.gemini.hero.mobile : PROJECT_ASSETS.gemini.hero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.gemini.hero.webm.mobile : PROJECT_ASSETS.gemini.hero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.gemini.hero.poster.mobile : PROJECT_ASSETS.gemini.hero.poster.desktop}
            aspectRatio={isMobile ? "625 / 710" : "1260 / 710"}
            containerProps={getProjectClickableContainerProps('gemini')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...getFadeInStyles(firstHeroImageVisible),
            }}
          />

          {/* Split Left */}
          <Video
            src={PROJECT_ASSETS.gemini.left.video}
            webmSrc={PROJECT_ASSETS.gemini.left.webm}
            poster={PROJECT_ASSETS.gemini.left.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('gemini')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...getFadeInWithDelay(googleVisible, ANIMATION_DELAYS.short),
            }}
          />

          {/* Split Right */}
          <Video
            src={PROJECT_ASSETS.gemini.right.video}
            webmSrc={PROJECT_ASSETS.gemini.right.webm}
            poster={PROJECT_ASSETS.gemini.right.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('gemini')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...getFadeInWithDelay(googleVisible, ANIMATION_DELAYS.short),
            }}
          />
        </section>

        {/* Chromebook.com Section */}
        <section 
          ref={(el: HTMLElement | null) => {
            chromebookProjectRef.current = el;
          }}
          data-project-section="chromebook"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: LAYOUT.grid.gap,
            marginTop: LAYOUT.grid.gap,
          }}
        >
          {/* Full Width - Hero Video */}
          <Video
            key={isMobile ? 'chromebook-hero-mobile' : 'chromebook-hero-desktop'}
            src={isMobile ? PROJECT_ASSETS.chromebook.hero.mobile : PROJECT_ASSETS.chromebook.hero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.chromebook.hero.webm.mobile : PROJECT_ASSETS.chromebook.hero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.chromebook.hero.poster.mobile : PROJECT_ASSETS.chromebook.hero.poster.desktop}
            aspectRatio={isMobile ? "625 / 710" : "1260 / 710"}
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...(chromebookVisible ? { 
                opacity: 1, 
                transform: 'translateY(0)',
                transition: 'none' // Instant appearance for preloaded content
              } : { 
                opacity: 0, 
                transform: 'translateY(30px)',
                transition: TRANSITIONS.fadeIn
              }),
            }}
          />

          {/* Split Left */}
          <Video
            src={PROJECT_ASSETS.chromebook.left.video}
            webmSrc={PROJECT_ASSETS.chromebook.left.webm}
            poster={PROJECT_ASSETS.chromebook.left.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...(chromebookVisible ? { 
                opacity: 1, 
                transform: 'translateY(0)',
                transition: 'none' // Instant appearance for preloaded content
              } : { 
                opacity: 0, 
                transform: 'translateY(30px)',
                transition: TRANSITIONS.fadeIn
              }),
            }}
          />

          {/* Split Right */}
          <Video
            src={PROJECT_ASSETS.chromebook.right.video}
            webmSrc={PROJECT_ASSETS.chromebook.right.webm}
            poster={PROJECT_ASSETS.chromebook.right.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...(chromebookVisible ? { 
                opacity: 1, 
                transform: 'translateY(0)',
                transition: 'none' // Instant appearance for preloaded content
              } : { 
                opacity: 0, 
                transform: 'translateY(30px)',
                transition: TRANSITIONS.fadeIn
              }),
            }}
          />

          {/* Full Width - Gaming Hero Video */}
          <Video
            key={isMobile ? 'chromebook-gaming-hero-mobile' : 'chromebook-gaming-hero-desktop'}
            src={isMobile ? PROJECT_ASSETS.chromebook.gamingHero.mobile : PROJECT_ASSETS.chromebook.gamingHero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.chromebook.gamingHero.webm.mobile : PROJECT_ASSETS.chromebook.gamingHero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.chromebook.gamingHero.poster.mobile : PROJECT_ASSETS.chromebook.gamingHero.poster.desktop}
            aspectRatio={isMobile ? "625 / 710" : "1260 / 710"}
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...(chromebookVisible ? { 
                opacity: 1, 
                transform: 'translateY(0)',
                transition: 'none' // Instant appearance for preloaded content
              } : { 
                opacity: 0, 
                transform: 'translateY(30px)',
                transition: TRANSITIONS.fadeIn
              }),
            }}
          />

          {/* Split Left - Gaming */}
          <Video
            src={PROJECT_ASSETS.chromebook.gamingLeft.video}
            webmSrc={PROJECT_ASSETS.chromebook.gamingLeft.webm}
            poster={PROJECT_ASSETS.chromebook.gamingLeft.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...(chromebookVisible ? { 
                opacity: 1, 
                transform: 'translateY(0)',
                transition: 'none' // Instant appearance for preloaded content
              } : { 
                opacity: 0, 
                transform: 'translateY(30px)',
                transition: TRANSITIONS.fadeIn
              }),
            }}
          />

          {/* Split Right - Gaming */}
          <Video
            src={PROJECT_ASSETS.chromebook.gamingRight.video}
            webmSrc={PROJECT_ASSETS.chromebook.gamingRight.webm}
            poster={PROJECT_ASSETS.chromebook.gamingRight.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('chromebook')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...(chromebookVisible ? { 
                opacity: 1, 
                transform: 'translateY(0)',
                transition: 'none' // Instant appearance for preloaded content
              } : { 
                opacity: 0, 
                transform: 'translateY(30px)',
                transition: TRANSITIONS.fadeIn
              }),
            }}
          />
        </section>

        {/* Polk Audio Section */}
        <section 
          ref={(el: HTMLElement | null) => {
            polkProjectRef.current = el;
          }}
          data-project-section="polk"
          style={{
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : 'repeat(2, 1fr)',
            gap: LAYOUT.grid.gap,
            marginTop: LAYOUT.grid.gap,
            // Preloaded projects appear instantly (no animation)
            opacity: polkVisible ? 1 : 0,
            transform: polkVisible ? 'translateY(0)' : 'translateY(30px)',
            transition: polkVisible ? 'none' : TRANSITIONS.fadeIn, // No transition when preloaded
          }}
        >
          {/* Full Width - Hero Video */}
          <Video
            key={isMobile ? 'polk-hero-mobile' : 'polk-hero-desktop'}
            src={isMobile ? PROJECT_ASSETS.polk.hero.mobile : PROJECT_ASSETS.polk.hero.desktop}
            webmSrc={isMobile ? PROJECT_ASSETS.polk.hero.webm.mobile : PROJECT_ASSETS.polk.hero.webm.desktop}
            poster={isMobile ? PROJECT_ASSETS.polk.hero.poster.mobile : PROJECT_ASSETS.polk.hero.poster.desktop}
            aspectRatio={isMobile ? "625 / 710" : "1260 / 710"}
            containerProps={getProjectClickableContainerProps('polk')}
            style={{
              gridColumn: isMobile ? '1' : '1 / -1',
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
            }}
          />

          {/* Split Left */}
          <Video
            src={PROJECT_ASSETS.polk.left.video}
            webmSrc={PROJECT_ASSETS.polk.left.webm}
            poster={PROJECT_ASSETS.polk.left.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('polk')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...(polkVisible ? { 
                opacity: 1, 
                transform: 'translateY(0)',
                transition: 'none' // Instant appearance for preloaded content
              } : { 
                opacity: 0, 
                transform: 'translateY(30px)',
                transition: TRANSITIONS.fadeIn
              }),
            }}
          />

          {/* Split Right */}
          <Video
            src={PROJECT_ASSETS.polk.right.video}
            webmSrc={PROJECT_ASSETS.polk.right.webm}
            poster={PROJECT_ASSETS.polk.right.poster}
            aspectRatio="625 / 710"
            containerProps={getProjectClickableContainerProps('polk')}
            style={{
              cursor: isMobile || !isNavCompact ? undefined : 'pointer',
              ...(polkVisible ? { 
                opacity: 1, 
                transform: 'translateY(0)',
                transition: 'none' // Instant appearance for preloaded content
              } : { 
                opacity: 0, 
                transform: 'translateY(30px)',
                transition: TRANSITIONS.fadeIn
              }),
            }}
          />
        </section>
      </div>
    </>
  );
}

function AboutContent({ isMobile, activeTab }) {
  const [heroRef, heroVisible] = useScrollAnimation(activeTab);
  const [partnersRef, partnersVisible] = useScrollAnimation(activeTab);
  const [servicesRef, servicesVisible] = useScrollAnimation(activeTab);
  const [teamRef, teamVisible] = useScrollAnimation(activeTab);
  const [hoveredMember, setHoveredMember] = useState<TeamMember | null>(null);

  // Partner logos from assets config
  const partnerLogos = PARTNER_LOGOS;

  // Create team members from photos - dynamically parse filenames and create team member objects
  const teamMembers = useMemo(() => {
    // Create team members from all photos
    const members: TeamMember[] = Object.entries(TEAM_PHOTOS).map(([filenameKey, imageSrc]) => {
      // Reconstruct filename from key (add .png extension)
      const filename = `${filenameKey}.png`;
      return createTeamMemberFromFilename(filename, imageSrc);
    });

    // Define the 4 priority members that should always appear first (in this order)
    const priorityMemberIds = [
      'Dusan Hamlin : CEO',
      'Ben Aldred : Design',
      'Aman Paul : Strategy',
      'Tori Jefferson : Managing Director',
    ];

    // Extract priority members in order
    const priorityMembers: TeamMember[] = [];
    priorityMemberIds.forEach(id => {
      const member = members.find(m => m.id === id);
      if (member) {
        priorityMembers.push(member);
      }
    });

    // Get remaining members (excluding priority members)
    const remainingMembers = members.filter(m => !priorityMemberIds.includes(m.id));

    // Shuffle the remaining members
    const shuffledRemaining = shuffleArray(remainingMembers);

    // Combine: priority members first, then shuffled remaining
    return [...priorityMembers, ...shuffledRemaining];
  }, []);

  const handleMemberHover = (member: TeamMember) => {
    setHoveredMember(member);
  };

  const handleMemberLeave = () => {
    setHoveredMember(null);
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : 'repeat(4, 1fr)',
      gap: '10px',
      paddingBottom: '40px',
    }}>
      {/* Introduction Section */}
      <section 
        id="introduction"
        ref={heroRef}
        style={{
          gridColumn: isMobile ? '1' : '2 / 5',
          display: 'flex',
          flexDirection: 'column',
          gap: SPACING.xxl,
          ...getFadeInStyles(heroVisible),
        }}
      >
        <p style={{
          fontSize: '14px',
          color: '#777',
          fontWeight: '400',
          letterSpacing: '-0.1px',
          lineHeight: '1.4',
          margin: 0,
          maxWidth: '320px',
          paddingTop: isMobile ? '10px' : 0,
        }}>
          Small team. Smart moves. Big impact. We work alongside your team, make the thinking tangible, and build foundations that others can scale.
        </p>

        {/* Hero Video/Image */}
        <Video
          key={isMobile ? 'about-hero-mobile' : 'about-hero-desktop'}
          src={isMobile ? ABOUT_ASSETS.hero.mobile : ABOUT_ASSETS.hero.desktop}
          aspectRatio={isMobile ? '625 / 710' : '945 / 533'}
          loadImmediately={true}
          style={{
            width: '100%',
          }}
        />
      </section>

      {/* Partners Section */}
      <section 
        id="partners"
        ref={partnersRef}
        style={{
          gridColumn: isMobile ? '1' : '2 / 5',
          marginTop: SPACING.hero,
          paddingTop: SPACING.xxl,
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.grid.gapMedium,
          ...getFadeInWithDelay(partnersVisible, ANIMATION_DELAYS.short),
        }}
      >
        <p style={{
          fontSize: '14px',
          color: '#777',
          fontWeight: '400',
          letterSpacing: '-0.1px',
          lineHeight: '1.4',
          margin: 0,
        }}>
          We're proud to partner with the best.
        </p>
        
        {/* Client Logos - Horizontal Row */}
        <div style={{
          display: 'flex',
          columnGap: '80px',
          rowGap: '0px',
          flexWrap: 'wrap',
          alignItems: 'flex-start',
        }}>
          {partnerLogos.map((partner, i) => (
            <div 
              key={i} 
              style={{
                height: '114px',
                width: 'auto',
                backgroundColor: 'white',
                borderRadius: '5px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start',
                opacity: partnersVisible ? 1 : 0,
                transform: partnersVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: 'opacity 0.6s ease, transform 0.6s ease',
                overflow: 'hidden',
              }}
            >
              <img 
                src={partner.logo}
                alt={`${partner.name} logo`}
                style={{
                  height: '100%',
                  width: 'auto',
                  objectFit: 'contain',
                  display: 'block',
                }}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section 
        id="services"
        ref={servicesRef}
        style={{
          gridColumn: isMobile ? '1' : '2 / 5',
          marginTop: SPACING.hero,
          display: 'flex',
          flexDirection: 'column',
          gap: LAYOUT.grid.gapMedium,
          ...getFadeInStyles(servicesVisible),
        }}
      >
        <p style={{
          fontSize: '14px',
          color: '#777',
          fontWeight: '400',
          letterSpacing: '-0.1px',
          lineHeight: '1.4',
          margin: 0,
          maxWidth: '469px',
        }}>
          We work where the future is still being figured out: new products, new positions, new possibilities. We bring clarity to the ambition, craft to the execution, and momentum to everything that follows.
        </p>

        {/* Services Columns */}
        <div style={{
          display: 'flex',
          gap: '24px',
          marginTop: '24px',
        }}>
          {/* A partner to plan your future Column */}
          <div style={{
            flex: 1,
            maxWidth: '360px',
          }}>
            <p style={{
              fontSize: '14px',
              color: '#777',
              fontWeight: '400',
              letterSpacing: '-0.1px',
              lineHeight: '1.4',
              margin: '0 0 24px 0',
            }}>
              A partner to plan your future
            </p>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}>
              <ServiceItem 
                title="AI strategy"
                body="Positioning, architecture and naming, go to market"
                isVisible={servicesVisible}
              />
              <ServiceItem 
                title="Brand strategy"
                body="Positioning, architecture and naming, go to market"
                isVisible={servicesVisible}
              />
              <ServiceItem 
                title="Product strategy"
                body="New proposition and product development"
                isVisible={servicesVisible}
              />
              <ServiceItem 
                title="Experience strategy"
                body="Experience visioning and ideation, service design"
                isVisible={servicesVisible}
              />
              <ServiceItem 
                title="Org enablement"
                body="Organizational design, strategic planning, optimizing process"
                isVisible={servicesVisible}
              />
            </div>
          </div>

          {/* A partner to bring your brand to life Column */}
          <div style={{
            flex: 1,
            maxWidth: '360px',
          }}>
            <p style={{
              fontSize: '14px',
              color: '#777',
              fontWeight: '400',
              letterSpacing: '-0.1px',
              lineHeight: '1.4',
              margin: '0 0 24px 0',
            }}>
              A partner to bring your brand to life
            </p>

            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}>
              <ServiceItem 
                title="Creative concepting"
                body="Showcasing the future of the brand"
                isVisible={servicesVisible}
              />
              <ServiceItem 
                title="Brand identity & design"
                body="Design systems, GTM toolkits and assets"
                isVisible={servicesVisible}
              />
              <ServiceItem 
                title="Experience prototyping"
                body="XYZ"
                isVisible={servicesVisible}
              />
              <ServiceItem 
                title="Customer experience design"
                body="Digital, product and physical retail design"
                isVisible={servicesVisible}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section 
        id="team"
        ref={teamRef}
        style={{
          gridColumn: isMobile ? '1' : '2 / 5',
          marginTop: SPACING.hero,
          paddingTop: SPACING.xxl,
          display: 'flex',
          flexDirection: 'column',
          ...getFadeInStyles(teamVisible),
        }}
      >
        {/* Team Intro */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
        }}>
          <p style={{
            fontSize: '14px',
            color: '#777',
            fontWeight: '400',
            letterSpacing: '-0.1px',
            lineHeight: '1.4',
            margin: '0 0 16px 0',
          }}>
            Small team. Smart f#@&!$.
          </p>

          {/* Team Photos Grid */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '4px',
            maxWidth: '620px',
          }}>
            {teamMembers.map((member) => (
              <button
                key={member.id}
                onMouseEnter={() => handleMemberHover(member)}
                onMouseLeave={handleMemberLeave}
                onFocus={() => handleMemberHover(member)}
                onBlur={handleMemberLeave}
                style={{
                  font: 'inherit',
                  width: '48px',
                  height: '48px',
                  backgroundColor: 'transparent',
                  borderRadius: '0px',
                  overflow: 'hidden',
                  opacity: teamVisible ? (hoveredMember?.id === member.id ? 0.8 : 1) : 0,
                  transform: teamVisible ? 'translateY(0)' : 'translateY(30px)',
                  transition: 'opacity 0.6s ease, transform 0.6s ease',
                  border: 'none',
                  padding: 0,
                  cursor: 'default',
                }}
                aria-label={`${member.name}${member.department ? `, ${member.department}` : ''}`}
              >
                <img 
                  src={member.imageSrc} 
                  alt={member.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
              </button>
            ))}
          </div>
        </div>

        {/* Team Footer */}
        <div style={{
          marginTop: '40px',
        }}>
          <div style={{
            height: '16px', // Fixed height to prevent layout shift
            display: 'flex',
            alignItems: 'center',
          }}>
            {hoveredMember && (
              <p style={{
                fontSize: '14px',
                color: 'black',
                fontWeight: '400',
                letterSpacing: '-0.1px',
                lineHeight: '1.4',
                margin: 0,
              }}>
                {hoveredMember.name}{hoveredMember.department && <span style={{ color: 'black' }}> / {hoveredMember.department}</span>}
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}


function Footer({ isMobile, footerRef }) {
  return (
    <footer 
      ref={footerRef}
      style={{
        padding: isMobile ? `0 ${SPACING.md} 0 ${SPACING.md}` : `${SPACING.footer} ${SPACING.md} 0 ${SPACING.md}`,
        paddingBottom: isMobile ? '0' : '0',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
      }}>
      {/* Faded Logo - Desktop only */}
      {!isMobile && (
        <div style={{
          width: '100%',
          opacity: COLORS.logoOpacity,
          lineHeight: 0,
          marginBottom: '0',
          paddingBottom: '0',
          position: 'relative',
        }}>
          <div style={{
            width: '100%',
            aspectRatio: '1260 / 208',
          }}>
            <LogoSVG />
          </div>
        </div>
      )}

      {/* Mobile Footer Logo - Full logo, centered, with balanced spacing */}
      {isMobile && (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 0 56px',
          width: '100%',
        }}>
          <div style={{
            width: 'min(320px, 80vw)',
            maxWidth: '100%',
            aspectRatio: '1260 / 208',
            opacity: COLORS.logoOpacity,
            lineHeight: 0,
            pointerEvents: 'none',
          }}>
            <LogoSVG />
          </div>
        </div>
      )}

    </footer>
  );
}
