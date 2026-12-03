import React, { useState } from 'react';
import { Card, CardContent, Box, Typography, IconButton, Tooltip, Button } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link } from 'react-router-dom';
import { ProductPrice } from '../ProductPrice/ProductPrice';
import { ProductBadges } from '../ProductBadges/ProductBadges';
import { getProductWhatsAppUrl } from '../../layout/WhatsAppButton/WhatsAppButton';
import { WhatsAppWelcomeModal } from '../WhatsAppWelcome/WhatsAppWelcomeModal';

export const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const fallbackImage = 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80';
  const primaryImg = product.primaryImageUrl || fallbackImage;
  const secondaryImg = product.secondaryImageUrl || primaryImg;

  const productUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/products/${product.slug}`
    : `/products/${product.slug}`;

  const whatsAppUrl = getProductWhatsAppUrl(product, productUrl);

  return (
    <Card
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        borderRadius: { xs: 2.5, sm: 3 },
        overflow: 'hidden',
        border: '1px solid #EFEAE5',
        transition: 'all 0.35s cubic-bezier(0.25, 0.8, 0.25, 1)',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: '0 12px 30px rgba(184, 107, 96, 0.15)',
          borderColor: '#E8ABA3',
        },
      }}
    >
      {/* Badges Overlay */}
      <Box sx={{ position: 'absolute', top: 10, left: 10, zIndex: 2 }}>
        <ProductBadges
          isBestSeller={product.isBestSeller}
          isTrending={product.isTrending}
          isNewArrival={product.isNewArrival}
          isFeatured={product.isFeatured}
        />
      </Box>

      {/* WhatsApp Quick Order Floating Action Button */}
      <Box sx={{ position: 'absolute', top: 10, right: 10, zIndex: 2 }}>
        <Tooltip title="Welcome & Order on WhatsApp (8617456310)" arrow placement="left">
          <IconButton
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setWelcomeOpen(true);
            }}
            size="small"
            aria-label="Order on WhatsApp"
            sx={{
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              width: 32,
              height: 32,
              boxShadow: '0 3px 10px rgba(37, 211, 102, 0.4)',
              transition: 'all 0.25s ease',
              '&:hover': {
                backgroundColor: '#1EBE5D',
                transform: 'scale(1.12)',
                boxShadow: '0 5px 14px rgba(37, 211, 102, 0.6)',
              },
            }}
          >
            <WhatsAppIcon sx={{ fontSize: 19 }} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* Image Container with Smooth Transition */}
      <Box
        component={Link}
        to={`/products/${product.slug}`}
        sx={{
          position: 'relative',
          width: '100%',
          paddingTop: '115%', // Aspect ratio ~ 1:1.15
          overflow: 'hidden',
          backgroundColor: '#F9F6F3',
          display: 'block',
        }}
      >
        <Box
          component="img"
          src={isHovered ? secondaryImg : primaryImg}
          alt={product.name}
          loading="lazy"
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s ease, opacity 0.3s ease',
            transform: isHovered ? 'scale(1.05)' : 'scale(1)',
          }}
        />
      </Box>

      {/* Product Information */}
      <CardContent
        sx={{
          p: { xs: 1.5, sm: 2 },
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        <Box>
          {/* Brand */}
          <Typography
            variant="caption"
            sx={{
              textTransform: 'uppercase',
              color: '#8A807A',
              fontWeight: 600,
              fontSize: { xs: '0.65rem', sm: '0.75rem' },
              letterSpacing: '0.08em',
              display: 'block',
              mb: 0.5,
            }}
          >
            {product.brandName || 'Haute Beauty'}
          </Typography>

          {/* Title */}
          <Typography
            component={Link}
            to={`/products/${product.slug}`}
            sx={{
              fontFamily: "'Outfit', sans-serif",
              fontWeight: 600,
              color: '#1C1A1A',
              fontSize: { xs: '0.875rem', sm: '0.975rem' },
              lineHeight: 1.35,
              mb: 1,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              textDecoration: 'none',
              '&:hover': {
                color: '#B86B60',
              },
            }}
          >
            {product.name}
          </Typography>
        </Box>

        {/* Price & Stock info */}
        <Box sx={{ mt: 'auto', pt: 1 }}>
          <ProductPrice
            price={product.price}
            originalPrice={product.originalPrice}
            discountPercentage={product.discountPercentage}
            size="small"
          />

          {product.stockQuantity <= 5 && product.stockQuantity > 0 && (
            <Typography variant="caption" sx={{ color: '#D97706', fontWeight: 600, display: 'block', mt: 0.5 }}>
              Only {product.stockQuantity} left in stock!
            </Typography>
          )}

          {/* WhatsApp Order Action Button */}
          <Box sx={{ mt: 1.5 }}>
            <Button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setWelcomeOpen(true);
              }}
              variant="outlined"
              size="small"
              fullWidth
              startIcon={<WhatsAppIcon sx={{ fontSize: 16 }} />}
              sx={{
                borderColor: '#25D366',
                color: '#25D366',
                fontWeight: 600,
                fontSize: { xs: '0.725rem', sm: '0.775rem' },
                py: 0.5,
                borderRadius: 2,
                textTransform: 'none',
                transition: 'all 0.2s ease',
                '&:hover': {
                  backgroundColor: '#25D366',
                  color: '#FFFFFF',
                  borderColor: '#25D366',
                },
              }}
            >
              Order on WhatsApp
            </Button>
          </Box>
        </Box>
      </CardContent>

      {/* WhatsApp Welcome & Product Viewed Dialog */}
      <WhatsAppWelcomeModal
        open={welcomeOpen}
        onClose={() => setWelcomeOpen(false)}
        product={product}
        whatsAppUrl={whatsAppUrl}
      />
    </Card>
  );
};
