import React, { useState, useEffect, useRef } from 'react';
import { BORDER_RADIUS } from '../../constants/theme';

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
  ...props
}) => {
  const [shouldLoad, setShouldLoad] = useState(loadImmediately);
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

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
      onMouseEnter={onMouseEnter || undefined}
      onMouseLeave={onMouseLeave || undefined}
      style={{
        position: 'relative',
        aspectRatio: aspectRatio,
        borderRadius: BORDER_RADIUS.sm,
        overflow: 'hidden',
        backgroundColor: 'black',
        ...style,
      }}
      className={className}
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
          }}
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            zIndex: 1,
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
  );
};
