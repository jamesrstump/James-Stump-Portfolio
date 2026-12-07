import React, { useRef } from 'react';
import { useInfiniteScrollLoop } from '../../hooks/useInfiniteScrollLoop';
import { WorkFeed } from './WorkFeed';

export interface WorkContentProps {
  isMobile: boolean;
  activeTab: 'work' | 'about';
}

export function WorkContent({ isMobile, activeTab }: WorkContentProps) {
  const workFeedRootRef = useRef<HTMLDivElement>(null);
  const bufferCopyRef = useRef<HTMLDivElement>(null);
  const primaryCopyRef = useRef<HTMLDivElement>(null);
  const loopCopyRef = useRef<HTMLDivElement>(null);

  useInfiniteScrollLoop({
    enabled: activeTab === 'work',
    segmentRef: bufferCopyRef,
    scrollStartRef: primaryCopyRef,
    loopSegmentRef: loopCopyRef,
  });

  return (
    <div ref={workFeedRootRef}>
      <div ref={bufferCopyRef}>
        <WorkFeed copyId="a" isFirstCopy={false} isMobile={isMobile} activeTab={activeTab} />
      </div>
      <div ref={primaryCopyRef}>
        <WorkFeed copyId="b" isFirstCopy isMobile={isMobile} activeTab={activeTab} />
      </div>
      <div ref={loopCopyRef}>
        <WorkFeed copyId="c" isLoopCopy isMobile={isMobile} activeTab={activeTab} />
      </div>
    </div>
  );
}
