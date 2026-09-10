import React from 'react';
import { Box, Chip } from '@mui/material';

interface ProductBadgesProps {
  isBestSeller?: boolean;
  isTrending?: boolean;
  isNewArrival?: boolean;
  isFeatured?: boolean;
}

export const ProductBadges: React.FC<ProductBadgesProps> = ({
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
            backgroundColor: '#B86B60',
            color: '#FFFFFF',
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
            backgroundColor: '#FAF0E6',
            color: '#9C5248',
            border: '1px solid #E8ABA3',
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
