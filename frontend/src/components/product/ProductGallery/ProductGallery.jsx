import React, { useState } from 'react';
import { Box, IconButton, useTheme } from '@mui/material';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

export const ProductGallery = ({ images, productName }) => {
  const theme = useTheme();
  const [selectedIndex, setSelectedIndex] = useState(0);

  const fallback = 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80';
  const displayImages = images && images.length > 0
    ? images
    : [{ imageUrl: fallback, isPrimary: true }];

  const currentImage = displayImages[selectedIndex]?.imageUrl || fallback;

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev === 0 ? displayImages.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev === displayImages.length - 1 ? 0 : prev + 1));
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {/* Main Image Stage */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          paddingTop: '105%',
          borderRadius: 4,
          overflow: 'hidden',
          backgroundColor: theme.palette.subtle || theme.palette.background.paper,
          border: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Box
          component="img"
          src={currentImage}
          alt={productName}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'opacity 0.3s ease',
          }}
        />

        {displayImages.length > 1 && (
          <>
            <IconButton
              onClick={handlePrev}
              size="small"
              sx={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                '&:hover': { backgroundColor: '#FFFFFF' },
              }}
            >
              <ArrowBackIosNewIcon sx={{ fontSize: 16 }} />
            </IconButton>

            <IconButton
              onClick={handleNext}
              size="small"
              sx={{
                position: 'absolute',
                right: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                backgroundColor: 'rgba(255, 255, 255, 0.85)',
                '&:hover': { backgroundColor: '#FFFFFF' },
              }}
            >
              <ArrowForwardIosIcon sx={{ fontSize: 16 }} />
            </IconButton>
          </>
        )}
      </Box>

      {/* Thumbnail Strip */}
      {displayImages.length > 1 && (
        <Box
          sx={{
            display: 'flex',
            gap: 1.5,
            overflowX: 'auto',
            pb: 1,
            '&::-webkit-scrollbar': { height: 4 },
          }}
        >
          {displayImages.map((img, idx) => (
            <Box
              key={img.id || idx}
              onClick={() => setSelectedIndex(idx)}
              sx={{
                width: { xs: 62, sm: 72 },
                height: { xs: 62, sm: 72 },
                flexShrink: 0,
                borderRadius: 2,
                overflow: 'hidden',
                cursor: 'pointer',
                border: selectedIndex === idx ? `2px solid ${theme.palette.primary.main}` : `1px solid ${theme.palette.divider}`,
                opacity: selectedIndex === idx ? 1 : 0.65,
                transition: 'all 0.2s ease',
                '&:hover': { opacity: 1 },
              }}
            >
              <Box
                component="img"
                src={img.imageUrl}
                alt={`${productName} thumbnail ${idx + 1}`}
                sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};
