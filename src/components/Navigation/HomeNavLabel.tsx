import React from 'react';
import { TRANSITIONS } from '../../constants/animations';

interface HomeNavLabelProps {
  activeProjectName: string | null;
  showProjectName: boolean;
}

const labelTextStyle: React.CSSProperties = {
  position: 'absolute',
  left: 0,
  right: 0,
  top: '50%',
  transform: 'translateY(-50%)',
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
};

export function HomeNavLabel({ activeProjectName, showProjectName }: HomeNavLabelProps) {
  return (
    <span
      style={{
        position: 'relative',
        display: 'block',
        width: '100%',
        height: '1.4em',
        lineHeight: '1.4em',
      }}
    >
      <span
        style={{
          ...labelTextStyle,
          opacity: showProjectName ? 0 : 1,
          transition: TRANSITIONS.fast,
        }}
      >
        Work
      </span>
      <span
        style={{
          ...labelTextStyle,
          opacity: showProjectName ? 1 : 0,
          transition: TRANSITIONS.fast,
        }}
      >
        {activeProjectName || 'Work'}
      </span>
    </span>
  );
}
