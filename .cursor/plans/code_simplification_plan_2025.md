# Code Simplification and Improvement Plan

**Scope:** Simplify and tighten the codebase without changing functionality.  
**Date:** January 2025  
**Primary file:** `AgencyHomepage.tsx` (~1893 lines)

---

## Executive Summary

The codebase has good foundations: theme constants, animation utilities, and some extracted components. There are many opportunities to reduce duplication, standardize patterns, remove leftover instrumentation, and split the monolithic `AgencyHomepage.tsx` into clearer modules.

---

## Phase 1: Quick Wins (Low Risk)

### 1.1 Remove debug instrumentation from Video.tsx
**Status:** Ready  
**Impact:** Cleaner code, no runtime overhead  
**Files:** `src/components/Video/Video.tsx`

There are several `#region agent log` blocks with fetch calls to a debug ingest endpoint. These should be removed.

### 1.2 Consolidate hardcoded theme values in navigation
**Status:** Ready  
**Impact:** Consistency, single source of truth  
**Files:** `src/AgencyHomepage.tsx`

The About and Contact nav tabs (desktop and mobile) use hardcoded values instead of theme constants:
- `'rgba(204, 202, 198, 0.4)'` → `COLORS.background.navHover`
- `'rgba(239, 237, 233, 0.6)'` → `COLORS.background.nav`
- `'5px'` → `BORDER_RADIUS.sm`
- `'14px'` → `TYPOGRAPHY.fontSize.base`
- `'400'` → `TYPOGRAPHY.fontWeight.normal`
- `'0.3s ease'` → `TRANSITIONS.fast` (or add `TRANSITIONS.fast` for transitions)
- `'30px'` → `LAYOUT.nav.height`
- `'black'` → `COLORS.text.primary`
- `'rgba(0, 0, 0, 0.6)'` → `COLORS.text.secondary`
- `'15px'` → Add to SPACING if needed
- `'12px 10px'` → `LAYOUT.mobileNav.padding`

~58 instances of hardcoded values in AgencyHomepage.

### 1.3 Consolidate animation utilities: deprecate getFadeInWithDelay
**Status:** Ready  
**Impact:** Less code, one API  
**Files:** `src/utils/animations.ts`, `src/AgencyHomepage.tsx`

`getFadeInWithDelay(isVisible, delay)` is equivalent to `getFadeInStyles(isVisible, delay)`. The latter already supports an optional delay. Replace all `getFadeInWithDelay(x, ANIMATION_DELAYS.short)` with `getFadeInStyles(x, ANIMATION_DELAYS.short)` and remove `getFadeInWithDelay`.

### 1.4 Add missing constants for magic numbers
**Status:** Ready  
**Files:** `src/constants/theme.ts`, `src/AgencyHomepage.tsx`

Several magic numbers appear in scroll/layout logic:
- `logoHeight = 200`, `maxMovement = 140`, `20`, `160` (mobile nav scroll)
- `SCROLL_CLAMP_OFFSET = 80` (desktop scroll clamp)
- `48px` (team member photo size)
- `40` (available width calc in ProjectInfoOverlay: `screenWidth - 40`)
- `625/710` (aspect ratio in ProjectInfoOverlay)

Move these into `LAYOUT` or a dedicated section in `theme.ts`.

### 1.5 Fix useScrollAnimation: observe when ref is ready
**Status:** Ready  
**Impact:** Correctness – sections may not animate if ref isn't mounted on first effect run  
**Files:** `src/hooks/useScrollAnimation.ts`

`useScrollAnimation` creates an observer but only observes if `ref.current` exists at effect run time. If the DOM isn't ready (common on tab switch), nothing gets observed. Mirror the retry pattern from `useProjectPreload` (setTimeout to re-check ref).

---

## Phase 2: Component Extraction (Medium Effort)

### 2.1 Extract NavTab / NavButton component
**Status:** Decision needed (see #1)  
**Impact:** ~150 lines reduction, reusable nav item  
**Files:** New `src/components/Navigation/NavTab.tsx`, `AgencyHomepage.tsx`

Desktop and mobile nav both render Work, About, Contact tabs with very similar styles. Extract a `NavTab` component that accepts `label`, `isActive`, `onClick`, `children` (for Contact’s inline expansion), and shared style props. Reduces duplication between desktop (3 tabs) and mobile (3 tabs).

### 2.2 Extract WorkContent into its own file
**Status:** Decision needed (see #2)  
**Impact:** ~800+ lines moved, clearer structure  
**Files:** New `src/components/WorkContent/WorkContent.tsx`, `AgencyHomepage.tsx`

`WorkContent` is a large inline component. Extract to `src/components/WorkContent/WorkContent.tsx` with props: `isMobile`, `projectsRef`, `activeTab`, `setActiveProjectName`, `isNavCompact`, `navRef`, `onProjectMediaClick`. Keeps `AgencyHomepage.tsx` focused on layout, routing, and shared state.

### 2.3 Extract AboutContent into its own file
**Status:** Decision needed (see #3)  
**Impact:** ~250+ lines moved  
**Files:** New `src/components/AboutContent/AboutContent.tsx`, `AgencyHomepage.tsx`

Similar to WorkContent. Props: `isMobile`, `activeTab`. Contains hero, services, partners, team sections.

### 2.4 Extract Footer into its own file
**Status:** Decision needed (see #4)  
**Impact:** ~60 lines moved  
**Files:** New `src/components/Footer/Footer.tsx`, `AgencyHomepage.tsx`

Footer is self-contained. Low risk extraction.

### 2.5 Extract ProjectSection / SplitVideoSection pattern
**Status:** Decision needed (see #5)  
**Impact:** Significant reduction in WorkContent repetition  
**Files:** New `src/components/WorkContent/ProjectSection.tsx` or similar

Each project (Gemini, Chromebook, Polk) follows the same structure: hero Video, two split Videos, labels. The `PROJECT_ASSETS` structure is already consistent. A `ProjectSection` component could accept `sectionId`, `assets`, `isVisible`, `isMobile`, `onMediaClick`, and render the hero + split layout. Reduces repeated Video blocks and conditional styling.

---

## Phase 3: Structural Improvements

### 3.1 Unify projects config (single source of truth)
**Status:** Decision needed (see #6)  
**Files:** `AgencyHomepage.tsx`, possibly `constants/projects.ts`

`PROJECT_SECTION_NAMES` and the `projects` array in WorkContent (desktop + mobile scroll effects) are defined separately. A single `PROJECTS` config could drive:
- Section names for nav/overlay
- Refs (still need to be created in WorkContent, but order is defined once)
- Scroll detection logic

### 3.2 Consider consolidating scroll effects
**Status:** Decision needed (see #7)  
**Files:** `AgencyHomepage.tsx`, `src/hooks/`

Multiple scroll listeners exist:
- Nav compact (desktop Work)
- Mobile nav position (logo zone)
- Desktop scroll clamp
- Contact dropdown close on scroll
- Project overlap (desktop + mobile, two separate effects)

Some could be unified (e.g. one scroll handler that dispatches to different logic) or extracted into custom hooks. This is more invasive; evaluate benefit vs. complexity.

### 3.3 Asset loading: lazy load below-fold project videos
**Status:** Decision needed (see #8)  
**Files:** `Video.tsx`, `useProjectPreload`, `AgencyHomepage.tsx`

`loadImmediately` is used for the top 2 projects. Remaining projects lazy-load via IntersectionObserver. This is already a good pattern. Optional improvement: ensure poster images are always loaded (they are), and consider `preload="metadata"` for videos that aren’t yet visible to reduce initial bandwidth. Likely already optimal.

---

## Phase 4: Cleanup and Polish

### 4.1 Add TypeScript types for component props
**Status:** Ready  
**Files:** `AgencyHomepage.tsx` (WorkContent, AboutContent, Footer)

`WorkContent`, `AboutContent`, and `Footer` use untyped props. Add explicit interfaces for better maintainability.

### 4.2 Remove empty useEffect in ProjectInfoOverlay
**Status:** Ready  
**Files:** `src/components/ProjectInfoOverlay/ProjectInfoOverlay.tsx`

```ts
useEffect(() => {
  // Intentionally empty: keep component reactive for future instrumentation if needed.
}, [open, widthPx, panelWidth, ...]);
```
This effect does nothing. Remove it unless there’s a specific reason to keep it (e.g. forcing re-renders).

### 4.3 Review PROJECT_SECTION_NAMES vs. projects array
**Status:** Ready  
**Files:** `AgencyHomepage.tsx`

Ensure `PROJECT_SECTION_NAMES` keys match `sectionId` used in `handleProjectMediaClick` and `getProjectClickableContainerProps`. Currently: `gemini`, `chromebook`, `polk` – verify consistency.

---

## Decisions for Discussion

These require your input before implementation. I’ll ask each one separately with a recommendation and confidence level.

| # | Decision | Recommendation | Confidence |
|---|----------|----------------|------------|
| 1 | Extract NavTab component for nav buttons? | Yes – reduces ~100+ lines of repeated styles | High |
| 2 | Extract WorkContent to separate file? | Yes – improves readability, ~800 lines | High |
| 3 | Extract AboutContent to separate file? | Yes – consistent with WorkContent | High |
| 4 | Extract Footer to separate file? | Yes – trivial, keeps layout clean | High |
| 5 | Extract ProjectSection for repeated hero+split layout? | Yes – removes most repetition in WorkContent | Medium |
| 6 | Unify projects config (single PROJECTS constant)? | Yes – single source of truth, less drift | Medium |
| 7 | Consolidate scroll handlers into shared hook(s)? | Defer – higher risk, marginal benefit | Low |
| 8 | Further optimize asset loading? | Defer – current approach is sound | Low |

---

## Implementation Order

1. **Phase 1** (all items): Quick wins, no structural changes  
2. **Phase 2** (per your decisions on #1–5): Component extractions  
3. **Phase 3** (per your decisions on #6–8): Structural improvements  
4. **Phase 4**: Cleanup and polish

---

## Files Touched (Summary)

| File | Phase 1 | Phase 2 | Phase 3 | Phase 4 |
|------|---------|---------|---------|---------|
| Video.tsx | Remove logs | – | – | – |
| AgencyHomepage.tsx | Hardcodes, anims | Extract components | Projects config? | Types |
| theme.ts | Add constants | – | – | – |
| animations.ts | Consolidate | – | – | – |
| useScrollAnimation.ts | Fix observe | – | – | – |
| ProjectInfoOverlay.tsx | – | – | – | Remove empty effect |
| New: NavTab.tsx | – | Maybe | – | – |
| New: WorkContent.tsx | – | Maybe | – | – |
| New: AboutContent.tsx | – | Maybe | – | – |
| New: Footer.tsx | – | Maybe | – | – |
| New: ProjectSection.tsx | – | Maybe | – | – |
| New: projects.ts | – | – | Maybe | – |
