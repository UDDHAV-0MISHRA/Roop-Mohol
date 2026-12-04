import React from 'react';
import { Box, Typography } from '@mui/material';
import logoMark from '../../../assets/roopmohal-logo-mark.png';

const SIZE_MAP = {
  xs: { mark: 24, title: '0.95rem', sub: '0.43rem', subTracking: '0.12em', gap: 0.75 },
  sm: { mark: 36, title: '1.25rem', sub: '0.58rem', subTracking: '0.24em', gap: 1.25 },
  md: { mark: 44, title: '1.45rem', sub: '0.625rem', subTracking: '0.24em', gap: 1.5 },
  lg: { mark: 76, title: '1.85rem', sub: '0.72rem', subTracking: '0.24em', gap: 1.25 },
  xl: { mark: 104, title: '2.25rem', sub: '0.8rem', subTracking: '0.24em', gap: 1.5 },
};

/**
 * BrandLogo — renders the exact Roopmohal R emblem with optional wordmark.
 * Variants:
 *  - "mark": emblem only (used on LoginPage top & PageLoader)
 *  - "horizontal": emblem + ROOPMOHAL / COSMETICS & BEAUTY side-by-side (Header, Sidebar, Footer)
 *  - "stacked": emblem centered above ROOPMOHAL / COSMETICS & BEAUTY (matches middle Logo Design panel)
 */
export const BrandLogo = ({
  variant = 'horizontal',
  size = 'md',
  dark = false,
  subtitle = 'COSMETICS & BEAUTY',
  markHeight,
  sx,
}) => {
  const preset = SIZE_MAP[size] || SIZE_MAP.md;
  const imgHeight = markHeight || preset.mark;

  const markElement = (
    <Box
      component="img"
      src={logoMark}
      alt="ROOPMOHAL Cosmetics & Beauty"
      sx={{
        height: imgHeight,
        width: 'auto',
        display: 'block',
        objectFit: 'contain',
        flexShrink: 0,
        userSelect: 'none',
        WebkitUserDrag: 'none',
      }}
    />
  );

  if (variant === 'mark') {
    return (
      <Box
        sx={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          ...sx,
        }}
      >
        {markElement}
      </Box>
    );
  }

  const isStacked = variant === 'stacked';

  return (
    <Box
      sx={{
        display: 'inline-flex',
        flexDirection: isStacked ? 'column' : 'row',
        alignItems: 'center',
        textAlign: isStacked ? 'center' : 'left',
        gap: preset.gap,
        ...sx,
      }}
    >
      {markElement}
      <Box sx={{ lineHeight: 1 }}>
        <Typography
          component="div"
          sx={{
            fontFamily: "'Cormorant Garamond', Georgia, serif",
            fontWeight: 700,
            fontSize: preset.title,
            letterSpacing: '0.07em',
            lineHeight: 1.05,
            color: dark ? '#FAF5F0' : '#2D2B2B',
            whiteSpace: 'nowrap',
          }}
        >
          ROOPMOHAL
        </Typography>
        {subtitle && (
          <Typography
            component="div"
            sx={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 600,
              fontSize: preset.sub,
              letterSpacing: preset.subTracking || '0.24em',
              '@media (max-width: 380px)': {
                fontSize: variant === 'horizontal' && size === 'xs' ? '0.4rem' : preset.sub,
                letterSpacing: variant === 'horizontal' && size === 'xs' ? '0.08em' : (preset.subTracking || '0.24em'),
              },
              lineHeight: 1.3,
              mt: 0.3,
              color: dark ? '#D9A79C' : '#7D7470',
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>
    </Box>
  );
};
