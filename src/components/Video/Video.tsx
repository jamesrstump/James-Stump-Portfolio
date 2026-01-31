import React, { useState, useEffect, useRef } from 'react';
import { BORDER_RADIUS, COLORS } from '../../constants/theme';

export interface VideoProps extends React.VideoHTMLAttributes<HTMLVideoElement> {
  src: string | null;
  webmSrc?: string | null;
  poster?: string | null;
  aspectRatio: string;
  style?: React.CSSProperties;
  className?: string;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
  loadImmediately?: boolean;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
}

/**
 * Video component with lazy loading, responsive loading, and image fallback
 */
export const Video: React.FC<VideoProps> = ({
  src,
  webmSrc,
  poster,
  aspectRatio,
  style = {},
  className = '',
  onMouseEnter,
  onMouseLeave,
  loadImmediately = false,
  containerProps,
  ...props
}) => {
  const [shouldLoad, setShouldLoad] = useState(loadImmediately);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const {
    style: containerStyle,
    role: containerRole,
    tabIndex: containerTabIndex,
    onClick: onContainerClick,
    onKeyDown: onContainerKeyDown,
    onMouseEnter: onContainerMouseEnter,
    onMouseLeave: onContainerMouseLeave,
    ...containerAttrs
  } = containerProps ?? {};
  const isInteractive = Boolean(containerProps && (onContainerClick || onContainerKeyDown || containerRole === 'button'));

  // Lazy load video when it enters viewport (unless loadImmediately is true)
  useEffect(() => {
    if (loadImmediately) {
      setShouldLoad(true);
      return;
    }

    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Small delay to ensure smooth loading
          setTimeout(() => {
            setShouldLoad(true);
          }, 100);
        }
      },
      {
        threshold: 0.1,
        rootMargin: '50px'
      }
    );

    observer.observe(containerRef.current);

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [loadImmediately]);

  // Update video source when src prop changes (for responsive switching)
  useEffect(() => {
    if (videoRef.current && src && shouldLoad) {
      // Force video to reload with new source
      const video = videoRef.current;
      const currentSrc = video.currentSrc;
      const newSrc = src;
      
      // Only reload if source actually changed
      if (currentSrc !== newSrc) {
        video.load();
      }
    }
  }, [src, shouldLoad]);

  // #region agent log
  // Log container mount/update state and resize events for hypothesis testing
  useEffect(() => {
    if (!containerRef.current) return;
    const logContainerState = (eventType: string) => {
      const containerRect = containerRef.current?.getBoundingClientRect();
      const containerStyles = containerRef.current ? window.getComputedStyle(containerRef.current) : null;
      const videoRect = videoRef.current?.getBoundingClientRect();
      const videoStyles = videoRef.current ? window.getComputedStyle(videoRef.current) : null;
      if (containerRect && containerStyles) {
        const videoOffsetTop = videoRect && containerRect ? videoRect.top - containerRect.top : null;
        const videoOffsetLeft = videoRect && containerRect ? videoRect.left - containerRect.left : null;
        const containerWidthFractional = containerRect.width % 1;
        const containerHeightFractional = containerRect.height % 1;
        const videoWidthFractional = videoRect ? videoRect.width % 1 : null;
        const videoHeightFractional = videoRect ? videoRect.height % 1 : null;
        fetch('http://127.0.0.1:7242/ingest/be8946b0-485c-4360-8e03-bf7ad43606f6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Video.tsx:useEffect',message:`Container state - ${eventType}`,data:{eventType,viewport:{width:window.innerWidth,height:window.innerHeight},container:{width:containerRect.width,widthFractional:containerWidthFractional,height:containerRect.height,heightFractional:containerHeightFractional,borderRadius:containerStyles.borderRadius,backgroundColor:containerStyles.backgroundColor,overflow:containerStyles.overflow,transform:containerStyles.transform,backfaceVisibility:containerStyles.backfaceVisibility},video:{exists:!!videoRef.current,width:videoRect?.width,widthFractional:videoWidthFractional,height:videoRect?.height,heightFractional:videoHeightFractional,offsetTop:videoOffsetTop,offsetLeft:videoOffsetLeft,transform:videoStyles?.transform},shouldLoad,src:src?.substring(src.lastIndexOf('/')+1)},timestamp:Date.now(),sessionId:'debug-session',runId:'run2',hypothesisId:'E'})}).catch(()=>{});
      }
    };
    logContainerState('mount');
    const timeoutId = setTimeout(() => logContainerState('delayed'), 500);
    const timeoutId2 = setTimeout(() => logContainerState('delayed2'), 1500);
    const handleResize = () => {
      logContainerState('resize');
    };
    window.addEventListener('resize', handleResize);
    return () => { 
      clearTimeout(timeoutId); 
      clearTimeout(timeoutId2);
      window.removeEventListener('resize', handleResize);
    };
  }, [shouldLoad, src]);
  // #endregion

  // Handle video load error
  const handleError = (e: React.SyntheticEvent<HTMLVideoElement, Event>) => {
    console.error('Video load error:', e, 'Source:', src);
    if (videoRef.current) {
      console.error('Video element:', videoRef.current);
    }
  };

  // Handle video load success
  const handleLoadedData = () => {
    if (videoRef.current) {
      // Ensure video plays
      videoRef.current.play().catch(err => {
        console.error('Video play error:', err);
      });
    }
    // #region agent log
    // Log video loaded state for hypothesis testing
    if (containerRef.current && videoRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const videoRect = videoRef.current.getBoundingClientRect();
      const containerStyles = window.getComputedStyle(containerRef.current);
      const videoStyles = window.getComputedStyle(videoRef.current);
      fetch('http://127.0.0.1:7242/ingest/be8946b0-485c-4360-8e03-bf7ad43606f6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Video.tsx:handleLoadedData',message:'Video loaded - dimensions and styles',data:{container:{width:containerRect.width,height:containerRect.height,borderRadius:containerStyles.borderRadius,backgroundColor:containerStyles.backgroundColor,overflow:containerStyles.overflow},video:{width:videoRect.width,height:videoRect.height,top:videoRect.top-containerRect.top,left:videoRect.left-containerRect.left,transform:videoStyles.transform,objectFit:videoStyles.objectFit}},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'A'})}).catch(()=>{});
    }
    // #endregion
  };

  return (
    <div
      ref={containerRef}
      onMouseEnter={
        isInteractive
          ? undefined
          : (e) => {
              onMouseEnter?.();
              onContainerMouseEnter?.(e);
            }
      }
      onMouseLeave={
        isInteractive
          ? undefined
          : (e) => {
              onMouseLeave?.();
              onContainerMouseLeave?.(e);
            }
      }
      style={{
        position: 'relative',
        aspectRatio: aspectRatio,
        backgroundColor: COLORS.background.default,
        borderRadius: BORDER_RADIUS.sm,
        overflow: 'hidden',
        ...style,
        ...containerStyle,
      }}
      className={className}
      {...(isInteractive ? containerAttrs : { ...containerAttrs, onClick: onContainerClick, onKeyDown: onContainerKeyDown, role: containerRole, tabIndex: containerTabIndex })}
    >
      {/* Edge overlay to cover anti-aliasing artifacts */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: BORDER_RADIUS.sm,
          border: `0.5px solid ${COLORS.background.default}`,
          pointerEvents: 'none',
          zIndex: 10,
        }}
      />
      
      {/* Content wrapper */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: BORDER_RADIUS.sm,
          overflow: 'hidden',
        }}
      >
        {/* Poster image fallback */}
        {poster && (
          <img
            src={poster}
            alt=""
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: shouldLoad ? 'none' : 'block',
              pointerEvents: 'none',
            }}
          />
        )}
        
        {/* Video element */}
        {shouldLoad && src && (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload={loadImmediately ? "auto" : "metadata"}
            onError={handleError}
            onLoadedData={handleLoadedData}
            onCanPlay={() => {
              if (videoRef.current) {
                videoRef.current.play().catch(err => {
                  console.error('Video autoplay failed:', err);
                });
              }
              // #region agent log
              // Log video canPlay state for hypothesis testing
              setTimeout(() => {
                if (containerRef.current && videoRef.current) {
                  const containerRect = containerRef.current.getBoundingClientRect();
                  const videoRect = videoRef.current.getBoundingClientRect();
                  const containerStyles = window.getComputedStyle(containerRef.current);
                  const videoStyles = window.getComputedStyle(videoRef.current);
                  fetch('http://127.0.0.1:7242/ingest/be8946b0-485c-4360-8e03-bf7ad43606f6',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({location:'Video.tsx:onCanPlay',message:'Video canPlay - rendered dimensions',data:{container:{width:containerRect.width,height:containerRect.height,borderRadius:containerStyles.borderRadius,backgroundColor:containerStyles.backgroundColor},video:{width:videoRect.width,height:videoRect.height,offsetTop:videoRect.top-containerRect.top,offsetLeft:videoRect.left-containerRect.left,transform:videoStyles.transform}},timestamp:Date.now(),sessionId:'debug-session',runId:'run1',hypothesisId:'B'})}).catch(()=>{});
                }
              }, 100);
              // #endregion
            }}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              zIndex: 1,
              pointerEvents: 'none',
            }}
            {...props}
          >
            {webmSrc && <source src={webmSrc} type="video/webm" />}
            <source src={src} type="video/mp4" />
            {/* Fallback text if video fails */}
            Your browser does not support the video tag.
          </video>
        )}
      </div>

      {/* Click/hover capture layer (ensures reliable interactions) */}
      {isInteractive && (
        <div
          {...containerAttrs}
          role={containerRole}
          tabIndex={containerTabIndex}
          onClick={onContainerClick}
          onKeyDown={onContainerKeyDown}
          onMouseEnter={(e) => {
            onMouseEnter?.();
            onContainerMouseEnter?.(e);
          }}
          onMouseLeave={(e) => {
            onMouseLeave?.();
            onContainerMouseLeave?.(e);
          }}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            cursor: (containerStyle && 'cursor' in containerStyle ? (containerStyle as React.CSSProperties).cursor : undefined) ?? 'pointer',
            // Ensures this layer captures the mouse, regardless of video element quirks.
            pointerEvents: 'auto',
            // Avoid any accidental inherited layout styles.
            background: 'transparent',
          }}
        />
      )}
    </div>
  );
};
