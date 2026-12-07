import React, { useState, useEffect, useRef } from 'react';
import { BORDER_RADIUS, COLORS } from '../../constants/theme';

export interface VideoProps extends Omit<React.VideoHTMLAttributes<HTMLVideoElement>, 'src' | 'poster'> {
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
  loop = true,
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

  // Pause playback when off-screen to reduce decode/GPU load (especially with looped feed copies)
  useEffect(() => {
    if (!shouldLoad || !containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const video = videoRef.current;
        if (!video) return;

        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      {
        threshold: 0,
        rootMargin: '800px 0px',
      }
    );

    observer.observe(containerRef.current);

    return () => {
      observer.disconnect();
    };
  }, [shouldLoad]);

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
            draggable={false}
            onContextMenu={(e) => e.preventDefault()}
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
            loop={loop}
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
