import React, { useState, useEffect, useRef } from 'react';
import { BORDER_RADIUS, COLORS } from '../../constants/theme';

export interface ProjectImageProps {
  src: string;
  aspectRatio: string;
  style?: React.CSSProperties;
  className?: string;
  loadImmediately?: boolean;
  containerProps?: React.HTMLAttributes<HTMLDivElement>;
}

/**
 * Project image component with lazy loading, matching Video component styling
 */
export const ProjectImage: React.FC<ProjectImageProps> = ({
  src,
  aspectRatio,
  style = {},
  className = '',
  loadImmediately = false,
  containerProps,
}) => {
  const [shouldLoad, setShouldLoad] = useState(loadImmediately);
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

  useEffect(() => {
    if (loadImmediately) {
      setShouldLoad(true);
      return;
    }

    if (!containerRef.current) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setShouldLoad(true), 100);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    observer.observe(containerRef.current);

    return () => {
      if (containerRef.current) {
        observer.unobserve(containerRef.current);
      }
    };
  }, [loadImmediately]);

  return (
    <div
      ref={containerRef}
      onContextMenu={(e) => e.preventDefault()}
      onMouseEnter={
        isInteractive
          ? undefined
          : (e) => {
              onContainerMouseEnter?.(e);
            }
      }
      onMouseLeave={
        isInteractive
          ? undefined
          : (e) => {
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

      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: BORDER_RADIUS.sm,
          overflow: 'hidden',
        }}
      >
        {shouldLoad && (
          <img
            src={src}
            alt=""
            draggable={false}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              pointerEvents: 'none',
            }}
          />
        )}
      </div>

      {isInteractive && (
        <div
          {...containerAttrs}
          role={containerRole}
          tabIndex={containerTabIndex}
          onClick={onContainerClick}
          onKeyDown={onContainerKeyDown}
          onMouseEnter={(e) => onContainerMouseEnter?.(e)}
          onMouseLeave={(e) => onContainerMouseLeave?.(e)}
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 2,
            cursor: (containerStyle && 'cursor' in containerStyle ? (containerStyle as React.CSSProperties).cursor : undefined) ?? 'pointer',
            pointerEvents: 'auto',
            background: 'transparent',
          }}
        />
      )}
    </div>
  );
};
