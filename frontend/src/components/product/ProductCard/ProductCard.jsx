import React, { useState } from 'react';
import { Card, CardContent, Box, Typography, IconButton, Tooltip, Button, Chip, alpha, useTheme } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import { Link } from 'react-router-dom';
import { ProductPrice } from '../ProductPrice/ProductPrice';
import { ProductBadges } from '../ProductBadges/ProductBadges';
import { Hover3DCard } from '../../common/Hover3DCard/Hover3DCard';
import { getProductWhatsAppUrl } from '../../layout/WhatsAppButton/WhatsAppButton';
import { WhatsAppWelcomeModal } from '../WhatsAppWelcome/WhatsAppWelcomeModal';
import { formatPrice } from '../../../app/config';

export const ProductCard = ({ product, isBlurred = false, onHoverChange }) => {
  const theme = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const [welcomeOpen, setWelcomeOpen] = useState(false);

  const fallbackImage =
    'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80';
  const primaryImg = product.primaryImageUrl || fallbackImage;
  const secondaryImg = product.secondaryImageUrl || primaryImg;

  const productUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/products/${product.slug}`
      : `/products/${product.slug}`;

  const whatsAppUrl = getProductWhatsAppUrl(product, productUrl);

  const stockLabel =
    product.stockQuantity <= 0
      ? 'Out of Stock'
      : product.stockQuantity <= 5
        ? `Only ${product.stockQuantity} left`
        : `In Stock (${product.stockQuantity} units)`;

  const statusTags = [
    product.isBestSeller && 'Best Seller',
    product.isTrending && 'Trending',
    product.isNewArrival && 'New Arrival',
    product.isFeatured && 'Featured',
  ].filter(Boolean);

  // 3D Spotlight Hover Panel showing BOTH the clear product image AND all details
  const hoverDetailsPanel = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Top Clear Product Image Preview */}
      <Box
        component={Link}
        to={`/products/${product.slug}`}
        sx={{
          position: 'relative',
          height: '42%',
          minHeight: 120,
          width: '100%',
          overflow: 'hidden',
          backgroundColor: '#FBF6F1',
          borderBottom: '1px solid rgba(232, 171, 163, 0.35)',
          display: 'block',
          flexShrink: 0,
        }}
      >
        <Box
          component="img"
          src={secondaryImg}
          alt={product.name}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.45s ease',
            transform: isHovered ? 'scale(1.06)' : 'scale(1)',
          }}
        />
        <Box sx={{ position: 'absolute', top: 8, left: 8, zIndex: 2 }}>
          <ProductBadges
            isBestSeller={product.isBestSeller}
            isTrending={product.isTrending}
            isNewArrival={product.isNewArrival}
            isFeatured={product.isFeatured}
          />
        </Box>
        {product.discountPercentage > 0 && (
          <Chip
            label={`${product.discountPercentage}% OFF`}
            size="small"
            sx={{
              position: 'absolute',
              bottom: 8,
              right: 8,
              height: 20,
              fontSize: '0.65rem',
              fontWeight: 700,
              backgroundColor: 'primary.main',
              color: 'primary.contrastText',
            }}
          />
        )}
      </Box>

      {/* Bottom All Details Section */}
      <Box
        sx={{
          flexGrow: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: { xs: 1.25, sm: 1.5 },
          overflow: 'hidden',
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 0.75, mb: 0.5 }}>
            <Typography
              variant="caption"
              sx={{
                textTransform: 'uppercase',
                color: '#E8ABA3',
                fontWeight: 700,
                letterSpacing: '0.08em',
                fontSize: '0.68rem',
              }}
            >
              {product.brandName || 'ROOPMOHAL'} • {product.categoryName || 'Cosmetics'}
            </Typography>
            {product.sku && (
              <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'monospace', fontSize: '0.64rem' }}>
                {product.sku}
              </Typography>
            )}
          </Box>

          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 700,
              fontSize: { xs: '0.98rem', sm: '1.08rem' },
              lineHeight: 1.18,
              color: '#FFFFFF',
              mb: 0.5,
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {product.name}
          </Typography>

          {product.shortDesc && (
            <Typography
              variant="caption"
              sx={{
                color: 'rgba(247, 238, 232, 0.82)',
                fontSize: '0.72rem',
                lineHeight: 1.38,
                mb: 0.75,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {product.shortDesc}
            </Typography>
          )}

          {statusTags.length > 0 && (
            <Box sx={{ display: 'flex', gap: 0.5, flexWrap: 'wrap', mb: 0.75 }}>
              {statusTags.slice(0, 3).map((tag) => (
                <Chip
                  key={tag}
                  label={tag}
                  size="small"
                  sx={{
                    height: 18,
                    fontSize: '0.62rem',
                    fontWeight: 600,
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    color: '#FAF5F0',
                  }}
                />
              ))}
            </Box>
          )}
        </Box>

        {/* Price, Stock & Actions */}
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 1, mb: 0.75 }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.75 }}>
              <Typography sx={{ fontWeight: 700, fontSize: '1rem', color: '#FFFFFF' }}>
                {formatPrice(product.price)}
              </Typography>
              {product.originalPrice > product.price && (
                <Typography sx={{ textDecoration: 'line-through', color: 'rgba(255,255,255,0.5)', fontSize: '0.74rem' }}>
                  {formatPrice(product.originalPrice)}
                </Typography>
              )}
            </Box>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
              <Inventory2OutlinedIcon
                sx={{
                  fontSize: 13,
                  color: product.stockQuantity <= 0 ? '#FCA5A5' : product.stockQuantity <= 5 ? '#FCD34D' : '#86EFAC',
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  color: product.stockQuantity <= 0 ? '#FCA5A5' : product.stockQuantity <= 5 ? '#FCD34D' : '#86EFAC',
                }}
              >
                {stockLabel}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 0.75 }}>
            <Button
              component={Link}
              to={`/products/${product.slug}`}
              variant="contained"
              fullWidth
              endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
              sx={{
                height: 36,
                minHeight: 36,
                borderRadius: '20px',
                background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                color: theme.palette.primary.contrastText,
                fontSize: '0.72rem',
                px: 1,
                '&:hover': {
                  background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
                },
              }}
            >
              Details
            </Button>
            <Button
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setWelcomeOpen(true);
              }}
              variant="outlined"
              fullWidth
              startIcon={<WhatsAppIcon sx={{ fontSize: 14 }} />}
              sx={{
                height: 36,
                minHeight: 36,
                borderRadius: '20px',
                borderColor: 'rgba(37, 211, 102, 0.75)',
                color: '#86EFAC',
                fontSize: '0.72rem',
                px: 1,
                '&:hover': {
                  backgroundColor: '#25D366',
                  borderColor: '#25D366',
                  color: '#FFFFFF',
                },
              }}
            >
              WhatsApp
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      <Hover3DCard
        borderRadius="18px"
        hoverOverlay={hoverDetailsPanel}
        isBlurred={isBlurred}
        onHoverChange={(state) => {
          setIsHovered(state);
          if (onHoverChange) onHoverChange(state);
        }}
        sx={{ height: '100%' }}
      >
        <Card
          sx={{
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            borderRadius: '18px',
            overflow: 'hidden',
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: theme.palette.background.paper,
            boxShadow: 'none',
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
                  width: 36,
                  height: 36,
                  boxShadow: '0 3px 10px rgba(37, 211, 102, 0.4)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    backgroundColor: '#1EBE5D',
                    transform: 'scale(1.1)',
                  },
                }}
              >
                <WhatsAppIcon sx={{ fontSize: 19 }} />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Image Container */}
          <Box
            component={Link}
            to={`/products/${product.slug}`}
            sx={{
              position: 'relative',
              width: '100%',
              paddingTop: '115%',
              overflow: 'hidden',
              backgroundColor: theme.palette.subtle || theme.palette.background.default,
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
                transition: 'transform 0.5s ease',
                transform: isHovered ? 'scale(1.05)' : 'scale(1)',
              }}
            />
          </Box>

          {/* Product Information */}
          <CardContent
            sx={{
              p: { xs: 1.25, sm: 2 },
              '&:last-child': { pb: { xs: 1.5, sm: 2 } },
              flexGrow: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <Box>
              <Typography
                variant="caption"
                sx={{
                  textTransform: 'uppercase',
                  color: 'text.secondary',
                  fontWeight: 600,
                  fontSize: { xs: '0.66rem', sm: '0.72rem' },
                  letterSpacing: '0.08em',
                  display: 'block',
                  mb: 0.4,
                }}
              >
                {product.brandName || 'Haute Beauty'}
              </Typography>

              <Typography
                component={Link}
                to={`/products/${product.slug}`}
                sx={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 600,
                  color: 'text.primary',
                  fontSize: { xs: '0.82rem', sm: '0.88rem' },
                  lineHeight: 1.35,
                  mb: 1,
                  display: '-webkit-box',
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: 'vertical',
                  overflow: 'hidden',
                  textDecoration: 'none',
                  '&:hover': {
                    color: 'primary.main',
                  },
                }}
              >
                {product.name}
              </Typography>
            </Box>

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

              <Box sx={{ mt: 1.25 }}>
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
                    fontSize: { xs: '0.7rem', sm: '0.78rem' },
                    height: 36,
                    minHeight: 36,
                    px: { xs: 1, sm: 1.5 },
                    whiteSpace: 'nowrap',
                    borderRadius: '20px',
                    textTransform: 'none',
                    '&:hover': {
                      backgroundColor: '#25D366',
                      color: '#FFFFFF',
                      borderColor: '#25D366',
                    },
                  }}
                >
                  <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                    WhatsApp Order
                  </Box>
                  <Box component="span" sx={{ display: { xs: 'none', sm: 'inline' } }}>
                    Order on WhatsApp
                  </Box>
                </Button>
              </Box>
            </Box>
          </CardContent>
        </Card>
      </Hover3DCard>

      <WhatsAppWelcomeModal
        open={welcomeOpen}
        onClose={() => setWelcomeOpen(false)}
        product={product}
        whatsAppUrl={whatsAppUrl}
      />
    </>
  );
};
