import type { CSSProperties } from 'react';
import { BORDER_RADIUS, LAYOUT } from '../../constants/theme';

export type NavSectionPosition = 'first' | 'middle' | 'last';

export function getNavSectionBorderRadius(position: NavSectionPosition): CSSProperties {
  const outer = LAYOUT.nav.outerRadius;
  const inner = BORDER_RADIUS.sm;

  if (position === 'first') {
    return {
      borderTopLeftRadius: outer,
      borderBottomLeftRadius: outer,
      borderTopRightRadius: inner,
      borderBottomRightRadius: inner,
    };
  }

  if (position === 'last') {
    return {
      borderTopLeftRadius: inner,
      borderBottomLeftRadius: inner,
      borderTopRightRadius: outer,
      borderBottomRightRadius: outer,
    };
  }

  return { borderRadius: inner };
}
