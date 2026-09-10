import React from 'react';
import { Box, Typography, Chip } from '@mui/material';
import { formatPrice } from '../../../app/config';

interface ProductPriceProps {
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  size?: 'small' | 'medium' | 'large';
}

export const ProductPrice: React.FC<ProductPriceProps> = ({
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
          color: '#1C1A1A',
          fontSize: priceFontSize,
          fontFamily: "'Outfit', sans-serif",
          letterSpacing: '-0.02em',
        }}
      >
        {formatPrice(price)}
      </Typography>

      {originalPrice && originalPrice > price && (
        <Typography
          sx={{
            textDecoration: 'line-through',
            color: '#9E948E',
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
            backgroundColor: '#FDF0ED',
            color: '#B86B60',
            border: '1px solid #F5D3CD',
          }}
        />
      ) : null}
    </Box>
  );
};
