import React, { useRef, useState } from 'react';
import { Box, alpha } from '@mui/material';

/**
 * Hover3DCard — Interactive 3D perspective card with cursor-reactive tilt,
 * specular rose-gold sheen, sibling blur support, and a 3D floating detail panel on hover.
 */
export const Hover3DCard = ({
  children,
  hoverOverlay,
  onClick,
  onHoverChange,
  isBlurred = false,
  maxTilt = 7,
  sx,
  contentSx,
  overlaySx,
  borderRadius = '20px',
}) => {
  const containerRef = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50 });

  const handleMouseMove = (e) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * (maxTilt * 2);
    const rx = (0.5 - py) * (maxTilt * 2);
    setTilt({
      rx: Number(rx.toFixed(2)),
      ry: Number(ry.toFixed(2)),
      gx: Math.round(px * 100),
      gy: Math.round(py * 100),
    });
  };

  const handleMouseEnter = () => {
    setHovered(true);
    if (onHoverChange) onHoverChange(true);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50 });
    if (onHoverChange) onHoverChange(false);
  };

  return (
    <Box
      ref={containerRef}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      sx={{
        perspective: '1100px',
        height: '100%',
        position: 'relative',
        zIndex: hovered ? 25 : 1,
        cursor: onClick ? 'pointer' : 'default',
        filter: isBlurred && !hovered ? 'blur(4px)' : 'none',
        opacity: isBlurred && !hovered ? 0.45 : 1,
        transform: isBlurred && !hovered ? 'scale(0.97)' : 'scale(1)',
        transition: 'filter 0.28s ease, opacity 0.28s ease, transform 0.28s ease',
        ...sx,
      }}
    >
      <Box
        sx={{
          position: 'relative',
          height: '100%',
          width: '100%',
          borderRadius,
          transformStyle: 'preserve-3d',
          transform: hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-8px) scale3d(1.03, 1.03, 1.03)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px) scale3d(1, 1, 1)',
          transition: hovered
            ? 'transform 0.14s ease-out, box-shadow 0.3s ease'
            : 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.45s ease',
          boxShadow: (theme) =>
            hovered
              ? `0 26px 54px rgba(32, 20, 18, 0.26), 0 10px 24px ${alpha(theme.palette.primary.main, 0.28)}`
              : '0 4px 18px rgba(28, 26, 26, 0.05)',
          overflow: 'hidden',
          ...contentSx,
        }}
      >
        {children}

        {/* Dynamic 3D Specular Sheen */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 4,
            opacity: hovered ? 1 : 0,
            transition: 'opacity 0.3s ease',
            background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(255, 244, 238, 0.24) 0%, rgba(232, 171, 163, 0.06) 38%, transparent 72%)`,
          }}
        />

        {/* Floating 3D Detail Panel */}
        {hoverOverlay && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              zIndex: 5,
              display: 'flex',
              flexDirection: 'column',
              borderRadius: 'inherit',
              border: (theme) => `1.5px solid ${alpha(theme.palette.primary.light, 0.65)}`,
              backgroundColor: 'rgba(26, 21, 20, 0.94)',
              color: '#FCF7F3',
              overflow: 'hidden',
              opacity: hovered ? 1 : 0,
              pointerEvents: hovered ? 'auto' : 'none',
              transform: hovered
                ? 'translateZ(24px) translateY(0px)'
                : 'translateZ(0px) translateY(10px)',
              transition: 'opacity 0.28s ease, transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
              ...overlaySx,
            }}
          >
            {hoverOverlay}
          </Box>
        )}
      </Box>
    </Box>
  );
};
