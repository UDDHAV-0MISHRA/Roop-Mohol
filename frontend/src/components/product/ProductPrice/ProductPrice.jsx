import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { formatPrice } from '../../../app/config';

export const ProductPrice = ({
  price,
  originalPrice,
  discountPercentage,
  size = 'medium',
}) => {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const priceFontSize = isLarge ? '1.875rem' : isSmall ? '1rem' : '1.25rem';
  const origFontSize = isLarge ? '1.125rem' : isSmall ? '0.75rem' : '0.875rem';

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flexWrap: 'wrap' }}>
      <Typography
        sx={{
          fontWeight: 700,
          color: 'text.primary',
          fontSize: priceFontSize,
          fontFamily: "'Plus Jakarta Sans', sans-serif",
          letterSpacing: '-0.02em',
        }}
      >
        {formatPrice(price)}
      </Typography>

      {originalPrice && originalPrice > price && (
        <Typography
          sx={{
            textDecoration: 'line-through',
            color: 'text.secondary',
            opacity: 0.75,
            fontSize: origFontSize,
          }}
        >
          {formatPrice(originalPrice)}
        </Typography>
      )}

      {discountPercentage && discountPercentage > 0 ? (
        <Chip
          label={`${discountPercentage}% OFF`}
          size="small"
          sx={{
            height: isSmall ? 18 : 22,
            fontSize: isSmall ? '0.625rem' : '0.7rem',
            fontWeight: 700,
            backgroundColor: (theme) => theme.palette.subtle || '#FDF0ED',
            color: 'primary.main',
            border: (theme) => `1px solid ${theme.palette.primary.light}`,
          }}
        />
      ) : null}
    </Box>
  );
};
