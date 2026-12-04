import React, { useEffect, useState } from 'react';
import {
  Container,
  Box,
  Typography,
  Grid,
  Chip,
  Divider,
  Paper,
  Snackbar,
  alpha,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import ShareIcon from '@mui/icons-material/Share';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import VerifiedIcon from '@mui/icons-material/Verified';
import { useParams, Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { Button } from '../../../components/common/Button/Button';
import { ProductGallery } from '../../../components/product/ProductGallery/ProductGallery';
import { ProductPrice } from '../../../components/product/ProductPrice/ProductPrice';
import { ProductBadges } from '../../../components/product/ProductBadges/ProductBadges';
import { ProductFeatures } from '../../../components/product/ProductFeatures/ProductFeatures';
import { ProductEnquiryModal } from '../../../components/product/ProductEnquiry/ProductEnquiryModal';
import { WhatsAppWelcomeModal } from '../../../components/product/WhatsAppWelcome/WhatsAppWelcomeModal';
import { ProductGrid } from '../../../components/product/ProductGrid/ProductGrid';
import { ErrorState } from '../../../components/common/ErrorState/ErrorState';
import { BackButton } from '../../../components/common/BackButton/BackButton';
import { productService } from '../services/productService';
import { getProductWhatsAppUrl } from '../../../components/layout/WhatsAppButton/WhatsAppButton';

export const ProductDetailsPage = () => {
  const { slug } = useParams();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [enquiryModalOpen, setEnquiryModalOpen] = useState(false);
  const [whatsAppModalOpen, setWhatsAppModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    if (!slug) return;
    const fetchDetails = async () => {
      setLoading(true);
      setError(null);
      try {
        const prod = await productService.getProductBySlug(slug);
        setProduct(prod);

        // Select first active variant by default if variants exist
        if (prod.variants && prod.variants.length > 0) {
          const firstActive = prod.variants.find((v) => Boolean(v.isActive)) || prod.variants[0];
          setSelectedVariant(firstActive);
        } else {
          setSelectedVariant(null);
        }

        // Fetch related products
        if (prod.categoryId) {
          const related = await productService.getRelated(prod.id, prod.categoryId, 4);
          setRelatedProducts(related);
        }
      } catch (err) {
        setError(err.message || 'Product not found');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (loading) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ py: 8 }}>
          <Typography variant="body1" textAlign="center">
            Curating exquisite cosmetic details...
          </Typography>
        </Container>
      </PageContainer>
    );
  }

  if (error || !product) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ py: 6 }}>
          <Box sx={{ mb: 3 }}>
            <BackButton fallbackTo="/products" />
          </Box>
          <ErrorState
            title="Cosmetic Product Not Found"
            message="The requested luxury product may have been archived or is temporarily unavailable."
          />
        </Container>
      </PageContainer>
    );
  }

  const currentPrice = selectedVariant?.price || product.price;
  const currentStock = selectedVariant?.stockQuantity ?? product.stockQuantity;
  const isOutOfStock = currentStock <= 0;

  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';
  const whatsAppOrderUrl = getProductWhatsAppUrl(
    product,
    currentUrl,
    undefined,
    {
      price: currentPrice,
      variant: selectedVariant,
    }
  );

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: product.name,
          text: `Check out ${product.name} on ROOPMOHOL Luxury Cosmetics`,
          url: window.location.href,
        });
      } catch {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      setToastMessage('Product link copied to clipboard!');
    }
  };

  return (
    <PageContainer hideFloatingWhatsApp={isMobile}>
      <Container maxWidth="xl" sx={{ pt: { xs: 2.5, md: 5 }, pb: { xs: 12, md: 5 } }}>
        {/* Back Button & Breadcrumbs */}
        <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'center', mb: { xs: 2.5, md: 3 }, flexWrap: 'wrap' }}>
          <BackButton fallbackTo="/products" />
          <Box sx={{ display: 'flex', gap: 0.75, alignItems: 'center', flexWrap: 'wrap', minWidth: 0 }}>
          <Typography component={Link} to="/" variant="caption" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
            Home
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
          <Typography component={Link} to="/products" variant="caption" sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>
            Shop
          </Typography>
          {product.categorySlug && (
            <>
              <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
              <Typography
                component={Link}
                to={`/categories/${product.categorySlug}`}
                variant="caption"
                sx={{ color: 'text.secondary', '&:hover': { color: 'primary.main' } }}
              >
                {product.categoryName}
              </Typography>
            </>
          )}
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
          <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 600 }}>
            {product.name}
          </Typography>
          </Box>
        </Box>

        <Grid container spacing={{ xs: 3, md: 6 }}>
          {/* Left Column: Swipeable / Interactive Product Gallery */}
          <Grid item xs={12} md={6}>
            <ProductGallery images={product.images} productName={product.name} />
          </Grid>

          {/* Right Column: Product Info & Actions */}
          <Grid item xs={12} md={6}>
            {/* Badges */}
            <Box sx={{ mb: 1.5 }}>
              <ProductBadges
                isBestSeller={product.isBestSeller}
                isTrending={product.isTrending}
                isNewArrival={product.isNewArrival}
                isFeatured={product.isFeatured}
              />
            </Box>

            {/* Brand */}
            {product.brandName && (
              <Typography
                component={Link}
                to={`/brands/${product.brandSlug}`}
                variant="overline"
                sx={{
                  color: 'primary.main',
                  fontWeight: 700,
                  letterSpacing: '0.12em',
                  display: 'block',
                  textDecoration: 'none',
                  mb: 0.5,
                }}
              >
                {product.brandName}
              </Typography>
            )}

            {/* Product Title */}
            <Typography
              variant="h2"
              sx={{
                color: 'text.primary',
                mb: 1.5,
              }}
            >
              {product.name}
            </Typography>

            {/* SKU & Authenticity Assurance */}
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
              <Typography variant="caption" sx={{ color: '#8A807A' }}>
                SKU: <strong>{selectedVariant?.sku || product.sku}</strong>
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, color: '#2E7D32' }}>
                <VerifiedIcon sx={{ fontSize: 14 }} />
                <Typography variant="caption" sx={{ fontWeight: 600 }}>
                  100% Authentic Brand Seal
                </Typography>
              </Box>
            </Box>

            {/* Short Description */}
            {product.shortDesc && (
              <Typography variant="body1" sx={{ color: 'text.secondary', lineHeight: 1.6, mb: 3 }}>
                {product.shortDesc}
              </Typography>
            )}

            {/* Pricing Section */}
            <Box sx={{ mb: 3 }}>
              <ProductPrice
                price={currentPrice}
                originalPrice={product.originalPrice}
                discountPercentage={product.discountPercentage}
                size="large"
              />
              <Typography variant="caption" sx={{ color: '#8A807A', display: 'block', mt: 0.5 }}>
                Inclusive of all taxes. Free shipping on orders over ₹999.
              </Typography>
            </Box>

            <Divider sx={{ my: 2 }} />

            {/* Variants Selector (Shade / Size) */}
            {product.variants && product.variants.length > 0 && (
              <Box sx={{ mb: 3 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5 }}>
                  Select {product.variants[0].variantName || 'Option'}:{' '}
                  <Box component="span" sx={{ color: 'primary.main', fontWeight: 600 }}>
                    {selectedVariant?.variantValue}
                  </Box>
                </Typography>

                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                  {product.variants.map((variant) => {
                    const isSelected = selectedVariant?.id === variant.id;
                    const variantOutOfStock = variant.stockQuantity <= 0;

                    return (
                      <Chip
                        key={variant.id}
                        label={variant.variantValue}
                        onClick={() => setSelectedVariant(variant)}
                        variant={isSelected ? 'filled' : 'outlined'}
                        sx={{
                          py: 2,
                          px: 1.5,
                          fontSize: '0.85rem',
                          fontWeight: 600,
                          backgroundColor: (t) => (isSelected ? t.palette.primary.main : t.palette.background.paper),
                          color: (t) => (isSelected ? t.palette.primary.contrastText : t.palette.text.primary),
                          borderColor: (t) => (isSelected ? t.palette.primary.main : t.palette.divider),
                          opacity: variantOutOfStock ? 0.45 : 1,
                          cursor: 'pointer',
                          '&:hover': {
                            backgroundColor: (t) => (isSelected ? t.palette.primary.dark : (t.palette.subtle || 'action.hover')),
                          },
                        }}
                      />
                    );
                  })}
                </Box>
              </Box>
            )}

            {/* Stock Quantity Notice */}
            <Box sx={{ mb: 3 }}>
              {isOutOfStock ? (
                <Chip label="Currently Sold Out" color="error" size="small" />
              ) : currentStock <= 5 ? (
                <Typography variant="body2" sx={{ color: '#D97706', fontWeight: 600 }}>
                  ⚡ Only {currentStock} units remaining in stock. Order promptly!
                </Typography>
              ) : (
                <Typography variant="body2" sx={{ color: '#2E7D32', fontWeight: 600 }}>
                  ✓ Available in Stock (Ready for Dispatch)
                </Typography>
              )}
            </Box>

            {/* Desktop Action Buttons */}
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 2, mb: 4 }}>
              <Button
                onClick={() => setWhatsAppModalOpen(true)}
                variant="contained"
                size="large"
                startIcon={<WhatsAppIcon sx={{ fontSize: 24 }} />}
                sx={{
                  backgroundColor: '#25D366',
                  color: '#FFFFFF',
                  px: 4,
                  py: 1.5,
                  fontSize: '1rem',
                  fontWeight: 700,
                  flexGrow: 1,
                  '&:hover': { backgroundColor: '#1EBE5D' },
                }}
              >
                ORDER ON WHATSAPP
              </Button>

              <Button
                variant="outlined"
                color="primary"
                size="large"
                startIcon={<HelpOutlineIcon />}
                onClick={() => setEnquiryModalOpen(true)}
              >
                Product Enquiry
              </Button>

              <Button
                variant="outlined"
                size="large"
                onClick={handleShare}
                sx={{ borderColor: theme.palette.divider, color: theme.palette.text.primary }}
              >
                <ShareIcon />
              </Button>
            </Box>

            {/* Product Feature Accordions (Benefits, Ingredients, How to use) */}
            <ProductFeatures features={product.features} description={product.description} />
          </Grid>
        </Grid>

        {/* Related Formulations Carousel / Grid */}
        {relatedProducts.length > 0 && (
          <Box sx={{ mt: 10 }}>
            <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
              COMPLETE THE REGAL LOOK
            </Typography>
            <Typography variant="h3" sx={{ mb: 4 }}>
              Related Formulations
            </Typography>
            <ProductGrid products={relatedProducts} />
          </Box>
        )}

        {/* Mobile Sticky Action Bar */}
        <Paper
          elevation={12}
          sx={{
            display: { xs: 'flex', md: 'none' },
            position: 'fixed',
            bottom: 60, // Above bottom nav
            left: 0,
            right: 0,
            zIndex: 1050,
            px: 1.5,
            py: 1.25,
            backgroundColor: alpha(theme.palette.background.paper, 0.96),
            backdropFilter: 'blur(8px)',
            borderTop: `1px solid ${theme.palette.divider}`,
            alignItems: 'center',
            gap: 1,
          }}
        >
          <Button
            variant="outlined"
            aria-label="Share product"
            onClick={handleShare}
            sx={{
              minWidth: 38,
              width: 38,
              height: 36,
              p: 0,
              borderRadius: '50%',
              borderColor: theme.palette.divider,
              color: theme.palette.text.primary,
              flexShrink: 0,
            }}
          >
            <ShareIcon sx={{ fontSize: 18 }} />
          </Button>

          <Button
            variant="outlined"
            color="primary"
            aria-label="Product enquiry"
            onClick={() => setEnquiryModalOpen(true)}
            sx={{
              minWidth: 38,
              width: 38,
              height: 36,
              p: 0,
              borderRadius: '50%',
              flexShrink: 0,
            }}
          >
            <HelpOutlineIcon sx={{ fontSize: 18 }} />
          </Button>

          <Button
            onClick={() => setWhatsAppModalOpen(true)}
            variant="contained"
            fullWidth
            startIcon={<WhatsAppIcon sx={{ fontSize: 20 }} />}
            sx={{
              backgroundColor: '#25D366',
              color: '#FFFFFF',
              fontWeight: 700,
              fontSize: { xs: '0.82rem', sm: '0.9rem' },
              height: 36,
              minHeight: 36,
              whiteSpace: 'nowrap',
              '&:hover': { backgroundColor: '#1EBE5D' },
            }}
          >
            ORDER ON WHATSAPP
          </Button>
        </Paper>

        {/* Product Enquiry Modal */}
        <ProductEnquiryModal
          open={enquiryModalOpen}
          onClose={() => setEnquiryModalOpen(false)}
          productId={product.id}
          productName={product.name}
        />

        {/* WhatsApp Welcome & Product Viewed Modal */}
        <WhatsAppWelcomeModal
          open={whatsAppModalOpen}
          onClose={() => setWhatsAppModalOpen(false)}
          product={product}
          whatsAppUrl={whatsAppOrderUrl}
        />

        {/* Share Copy Notification */}
        <Snackbar
          open={Boolean(toastMessage)}
          autoHideDuration={3000}
          onClose={() => setToastMessage(null)}
          message={toastMessage}
        />
      </Container>
    </PageContainer>
  );
};
