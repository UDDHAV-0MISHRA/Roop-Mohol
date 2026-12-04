import React from 'react';
import { Box, Chip } from '@mui/material';

export const ProductBadges = ({
  isBestSeller,
  isTrending,
  isNewArrival,
  isFeatured,
}) => {
  return (
    <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
      {isBestSeller && (
        <Chip
          label="BESTSELLER"
          size="small"
          sx={{
            height: 20,
            fontSize: '0.625rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            backgroundColor: '#1C1A1A',
            color: '#D4AF37',
          }}
        />
      )}
      {isTrending && (
        <Chip
          label="TRENDING"
          size="small"
          sx={{
            height: 20,
            fontSize: '0.625rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            backgroundColor: 'primary.main',
            color: 'primary.contrastText',
          }}
        />
      )}
      {isNewArrival && (
        <Chip
          label="NEW"
          size="small"
          sx={{
            height: 20,
            fontSize: '0.625rem',
            fontWeight: 700,
            letterSpacing: '0.05em',
            backgroundColor: (theme) => theme.palette.subtle || '#FAF0E6',
            color: 'primary.dark',
            border: (theme) => `1px solid ${theme.palette.primary.light}`,
          }}
        />
      )}
      {isFeatured && !isBestSeller && !isTrending && (
        <Chip
          label="FEATURED"
          size="small"
          sx={{
            height: 20,
            fontSize: '0.625rem',
            fontWeight: 700,
            backgroundColor: '#F5E7B8',
            color: '#5C4405',
          }}
        />
      )}
    </Box>
  );
};
