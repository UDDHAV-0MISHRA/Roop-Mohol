import React from 'react';
import { Box, Typography, keyframes } from '@mui/material';
import { BrandLogo } from '../BrandLogo/BrandLogo';

const rotateRing = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const twinkle = keyframes`
  0%, 100% {
    opacity: 0.25;
    transform: scale(0.85);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.25);
  }
`;

const pulseHalo = keyframes`
  0%, 100% {
    opacity: 0.55;
    transform: scale(0.98);
  }
  50% {
    opacity: 0.95;
    transform: scale(1.04);
  }
`;

const SPARKLE_POINTS = [
  { top: '26%', left: '28%', delay: '0s', size: 3 },
  { top: '20%', left: '62%', delay: '0.5s', size: 2.5 },
  { top: '54%', left: '75%', delay: '1.0s', size: 3 },
  { top: '72%', left: '66%', delay: '0.3s', size: 2 },
  { top: '66%', left: '26%', delay: '0.8s', size: 2.5 },
  { top: '38%', left: '72%', delay: '1.2s', size: 2 },
  { top: '76%', left: '46%', delay: '0.6s', size: 3 },
];

/**
 * PageLoader — Matches the Roopmohal Page Loader Design:
 * Frosted warm-taupe cosmetic studio backdrop, dual-arc glowing rose-gold ring,
 * twinkling stardust, centered exact R emblem, and "Enhancing your glow... Please wait".
 */
export const PageLoader = ({
  fullScreen = true,
  message = 'Enhancing your glow...',
  subMessage = 'Please wait',
  fadingOut = false,
}) => {
  return (
    <Box
      role="status"
      aria-live="polite"
      aria-label="Loading Roopmohal"
      sx={{
        position: fullScreen ? 'fixed' : 'relative',
        inset: fullScreen ? 0 : undefined,
        minHeight: fullScreen ? '100vh' : '70vh',
        width: '100%',
        zIndex: fullScreen ? 9999 : 10,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        opacity: fadingOut ? 0 : 1,
        pointerEvents: fadingOut ? 'none' : 'auto',
        transition: 'opacity 0.45s ease',
        // Warm frosted dark-taupe backdrop matching the Page Loader Design panel
        background:
          'radial-gradient(circle at 50% 42%, rgba(96, 84, 78, 0.92) 0%, rgba(62, 55, 51, 0.96) 55%, rgba(44, 39, 36, 0.98) 100%)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      {/* Subtle blurred cosmetic bokeh silhouettes behind the frost */}
      <Box
        aria-hidden="true"
        sx={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            top: '-10%',
            right: '-6%',
            width: { xs: 240, md: 380 },
            height: { xs: 240, md: 380 },
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(213, 155, 142, 0.24) 0%, transparent 70%)',
            filter: 'blur(36px)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '-8%',
            left: '-8%',
            width: { xs: 260, md: 420 },
            height: { xs: 260, md: 420 },
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(226, 178, 165, 0.22) 0%, transparent 70%)',
            filter: 'blur(42px)',
          }}
        />
        <Box
          sx={{
            position: 'absolute',
            bottom: '12%',
            right: '14%',
            width: { xs: 160, md: 240 },
            height: { xs: 160, md: 240 },
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(184, 107, 96, 0.22) 0%, transparent 70%)',
            filter: 'blur(30px)',
          }}
        />
      </Box>

      {/* Glowing Ring + Centered Emblem */}
      <Box
        sx={{
          position: 'relative',
          width: { xs: 148, sm: 164 },
          height: { xs: 148, sm: 164 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          mb: 3,
        }}
      >
        {/* Outer soft rose-gold glow */}
        <Box
          sx={{
            position: 'absolute',
            inset: 6,
            borderRadius: '50%',
            background:
              'radial-gradient(circle, rgba(242, 196, 186, 0.16) 0%, rgba(213, 155, 142, 0.08) 55%, transparent 75%)',
            boxShadow:
              '0 0 38px rgba(229, 160, 148, 0.42), inset 0 0 26px rgba(245, 208, 200, 0.18)',
            animation: `${pulseHalo} 2.6s ease-in-out infinite`,
          }}
        />

        {/* Rotating Dual-Arc Luminous Rose-Gold Ring */}
        <Box
          component="svg"
          viewBox="0 0 160 160"
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            animation: `${rotateRing} 1.85s linear infinite`,
            filter: 'drop-shadow(0 0 8px rgba(240, 182, 170, 0.78))',
          }}
        >
          <defs>
            <linearGradient id="roopmohalLoaderArcPrimary" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF5F2" stopOpacity="0.98" />
              <stop offset="45%" stopColor="#F1B7AA" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#C97C6F" stopOpacity="0.25" />
            </linearGradient>
            <linearGradient id="roopmohalLoaderArcSecondary" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#FCE7E1" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#C97C6F" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Subtle frosted circular track */}
          <circle
            cx="80"
            cy="80"
            r="68"
            fill="none"
            stroke="rgba(255, 240, 236, 0.22)"
            strokeWidth="4.5"
          />

          {/* Main upper-right glowing arc */}
          <circle
            cx="80"
            cy="80"
            r="68"
            fill="none"
            stroke="url(#roopmohalLoaderArcPrimary)"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeDasharray="145 285"
            transform="rotate(-90 80 80)"
          />

          {/* Secondary bottom glowing arc */}
          <circle
            cx="80"
            cy="80"
            r="68"
            fill="none"
            stroke="url(#roopmohalLoaderArcSecondary)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="68 362"
            transform="rotate(115 80 80)"
          />
        </Box>

        {/* Sparkling Stardust Particles inside Ring */}
        {SPARKLE_POINTS.map((dot, idx) => (
          <Box
            key={idx}
            sx={{
              position: 'absolute',
              top: dot.top,
              left: dot.left,
              width: dot.size,
              height: dot.size,
              borderRadius: '50%',
              backgroundColor: '#FFF4EF',
              boxShadow: '0 0 6px rgba(255, 235, 228, 0.9)',
              animation: `${twinkle} 2s ease-in-out infinite`,
              animationDelay: dot.delay,
              pointerEvents: 'none',
            }}
          />
        ))}

        {/* Exact Roopmohal R Emblem */}
        <Box
          sx={{
            position: 'relative',
            zIndex: 2,
            filter: 'drop-shadow(0 3px 12px rgba(255, 220, 212, 0.25))',
          }}
        >
          <BrandLogo variant="mark" markHeight={66} />
        </Box>
      </Box>

      {/* Loader Copy */}
      <Typography
        sx={{
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          color: '#F7F1EC',
          fontSize: { xs: '0.98rem', sm: '1.08rem' },
          fontWeight: 500,
          letterSpacing: '0.02em',
          textAlign: 'center',
          lineHeight: 1.45,
          px: 3,
          position: 'relative',
          zIndex: 2,
        }}
      >
        {message}
        {subMessage && (
          <>
            <br />
            <Box component="span" sx={{ color: 'rgba(247, 241, 236, 0.88)' }}>
              {subMessage}
            </Box>
          </>
        )}
      </Typography>

      {/* Bottom-right decorative four-point star */}
      <Box
        component="svg"
        viewBox="0 0 36 36"
        aria-hidden="true"
        sx={{
          position: 'absolute',
          bottom: { xs: 28, sm: 36 },
          right: { xs: 28, sm: 40 },
          width: 34,
          height: 34,
          opacity: 0.24,
          pointerEvents: 'none',
        }}
      >
        <path
          d="M18 0 C19.5 12.5 23.5 16.5 36 18 C23.5 19.5 19.5 23.5 18 36 C16.5 23.5 12.5 19.5 0 18 C12.5 16.5 16.5 12.5 18 0 Z"
          fill="#FFFFFF"
        />
      </Box>
    </Box>
  );
};
