import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  CardActionArea,
  Avatar,
  Chip,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SparklesIcon from '@mui/icons-material/AutoAwesome';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { Button } from '../../../components/common/Button/Button';
import { ProductGrid } from '../../../components/product/ProductGrid/ProductGrid';
import { bannerService } from '../../banners/services/bannerService';
import { categoryService } from '../../categories/services/categoryService';
import { productService } from '../../products/services/productService';
import { collectionService } from '../../collections/services/collectionService';
import { brandService } from '../../brands/services/brandService';
import { HomepageBanner } from '../../../types/banner';
import { Category } from '../../../types/category';
import { Product } from '../../../types/product';
import { Collection } from '../../../types/collection';
import { Brand } from '../../../types/brand';
import { buildWhatsAppUrl } from '../../../components/layout/WhatsAppButton/WhatsAppButton';

export const HomePage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [banners, setBanners] = useState<HomepageBanner[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [trendingProducts, setTrendingProducts] = useState<Product[]>([]);
  const [bestSellers, setBestSellers] = useState<Product[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        setLoading(true);
        const [bannersData, catsData, trendingData, bestData, colData, brandsData] =
          await Promise.all([
            bannerService.getBanners().catch(() => []),
            categoryService.getCategories().catch(() => []),
            productService.getTrending().catch(() => []),
            productService.getBestSellers().catch(() => []),
            collectionService.getCollections().catch(() => []),
            brandService.getBrands().catch(() => []),
          ]);

        setBanners(bannersData);
        setCategories(catsData);
        setTrendingProducts(trendingData);
        setBestSellers(bestData);
        setCollections(colData);
        setBrands(brandsData);
      } catch (err) {
        console.error('Error fetching home data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHomeData();
  }, []);

  // Banner auto-rotation
  useEffect(() => {
    if (banners.length <= 1) return;
    const interval = setInterval(() => {
      setActiveBannerIndex((prev) => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners.length]);

  const currentBanner = banners[activeBannerIndex] || {
    title: 'Timeless Luxury & Regal Radiance',
    subtitle: 'Discover our handcrafted couture cosmetics tailored for modern royalty.',
    desktopImageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=85',
    mobileImageUrl: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    buttonText: 'EXPLORE COLLECTION',
    buttonLink: '/products',
  };

  return (
    <PageContainer>
      {/* Hero Banner Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 440, sm: 520, md: 620 },
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#1C1A1A',
          overflow: 'hidden',
        }}
      >
        {/* Background Image with Warm Gradient Overlay */}
        <Box
          component="img"
          src={isMobile && currentBanner.mobileImageUrl ? currentBanner.mobileImageUrl : currentBanner.desktopImageUrl}
          alt={currentBanner.title}
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.65,
            transition: 'opacity 0.8s ease',
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(to right, rgba(28,26,26,0.92) 0%, rgba(28,26,26,0.65) 50%, rgba(28,26,26,0.2) 100%)',
          }}
        />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, py: { xs: 6, md: 10 } }}>
          <Box sx={{ maxWidth: { xs: '100%', md: 650 } }}>
            <Chip
              icon={<SparklesIcon sx={{ fontSize: '14px !important', color: '#D4AF37 !important' }} />}
              label="HAUTE BEAUTY 2026"
              size="small"
              sx={{
                backgroundColor: 'rgba(212, 175, 55, 0.15)',
                color: '#D4AF37',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                fontWeight: 700,
                letterSpacing: '0.1em',
                mb: 2,
              }}
            />

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '2.25rem', sm: '3rem', md: '3.75rem' },
                color: '#FFFFFF',
                lineHeight: 1.15,
                mb: 2,
                textShadow: '0 2px 10px rgba(0,0,0,0.3)',
              }}
            >
              {currentBanner.title}
            </Typography>

            <Typography
              variant="body1"
              sx={{
                color: '#E0D7D0',
                fontSize: { xs: '1rem', md: '1.2rem' },
                lineHeight: 1.6,
                mb: 4,
                maxWidth: 520,
              }}
            >
              {currentBanner.subtitle}
            </Typography>

            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap' }}>
              <Button
                component={Link}
                to={currentBanner.buttonLink || '/products'}
                variant="contained"
                size="large"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  backgroundColor: '#B86B60',
                  px: 4,
                  py: 1.5,
                  fontSize: '0.95rem',
                  '&:hover': { backgroundColor: '#9C5248' },
                }}
              >
                {currentBanner.buttonText || 'EXPLORE CATALOG'}
              </Button>

              <Button
                component="a"
                href={buildWhatsAppUrl('Hello ROOPMOHOL, I would like to explore your latest luxury cosmetics collection.')}
                target="_blank"
                rel="noopener noreferrer"
                variant="outlined"
                size="large"
                startIcon={<WhatsAppIcon />}
                sx={{
                  color: '#FFFFFF',
                  borderColor: 'rgba(255,255,255,0.4)',
                  px: 3,
                  py: 1.5,
                  '&:hover': {
                    borderColor: '#25D366',
                    backgroundColor: 'rgba(37, 211, 102, 0.1)',
                  },
                }}
              >
                WhatsApp Order
              </Button>
            </Box>
          </Box>
        </Container>

        {/* Carousel Indicators */}
        {banners.length > 1 && (
          <Box
            sx={{
              position: 'absolute',
              bottom: 24,
              left: '50%',
              transform: 'translateX(-50%)',
              display: 'flex',
              gap: 1.5,
              zIndex: 3,
            }}
          >
            {banners.map((_, index) => (
              <Box
                key={index}
                onClick={() => setActiveBannerIndex(index)}
                sx={{
                  width: activeBannerIndex === index ? 32 : 8,
                  height: 8,
                  borderRadius: 4,
                  backgroundColor: activeBannerIndex === index ? '#D4AF37' : 'rgba(255,255,255,0.4)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </Box>
        )}
      </Box>

      {/* Quick Category Icons Section */}
      <Container maxWidth="xl" sx={{ mt: { xs: 4, md: 6 }, mb: 6 }}>
        <Typography
          variant="h6"
          sx={{
            textAlign: 'center',
            fontSize: '0.85rem',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            color: '#8A807A',
            mb: 3,
            fontWeight: 600,
          }}
        >
          Curated Beauty Categories
        </Typography>

        <Box
          sx={{
            display: 'flex',
            gap: { xs: 2, sm: 3, md: 4 },
            overflowX: 'auto',
            py: 1,
            px: 1,
            justifyContent: { xs: 'flex-start', sm: 'center' },
            '&::-webkit-scrollbar': { height: 4 },
          }}
        >
          {categories.slice(0, 6).map((cat) => (
            <Box
              key={cat.id}
              component={Link}
              to={`/categories/${cat.slug}`}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                minWidth: { xs: 80, sm: 100 },
                textDecoration: 'none',
                transition: 'transform 0.25s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  '& .cat-avatar': {
                    borderColor: '#B86B60',
                    boxShadow: '0 8px 20px rgba(184, 107, 96, 0.25)',
                  },
                  '& .cat-name': {
                    color: '#B86B60',
                  },
                },
              }}
            >
              <Avatar
                className="cat-avatar"
                src={cat.imageUrl}
                alt={cat.name}
                sx={{
                  width: { xs: 68, sm: 84 },
                  height: { xs: 68, sm: 84 },
                  border: '2px solid #EAE3DD',
                  mb: 1.25,
                  transition: 'all 0.25s ease',
                  backgroundColor: '#F7F3F0',
                }}
              />
              <Typography
                className="cat-name"
                variant="body2"
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: '0.78rem', sm: '0.875rem' },
                  color: '#1C1A1A',
                  textAlign: 'center',
                  transition: 'color 0.2s',
                }}
              >
                {cat.name}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>

      {/* Featured Collections Showcase */}
      {collections.length > 0 && (
        <Box sx={{ backgroundColor: '#F6F0EB', py: 8, mb: 8 }}>
          <Container maxWidth="xl">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
              <Box>
                <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
                  EDITORIAL CURATIONS
                </Typography>
                <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem' }, color: '#1C1A1A' }}>
                  Signature Collections
                </Typography>
              </Box>
              <Button
                component={Link}
                to="/collections"
                variant="text"
                endIcon={<ArrowForwardIcon />}
                sx={{ color: '#B86B60', fontWeight: 600 }}
              >
                View All
              </Button>
            </Box>

            <Grid container spacing={3}>
              {collections.slice(0, 3).map((col) => (
                <Grid item xs={12} md={4} key={col.id}>
                  <Card
                    component={Link}
                    to={`/collections/${col.slug}`}
                    sx={{
                      position: 'relative',
                      height: 320,
                      borderRadius: 3,
                      overflow: 'hidden',
                      textDecoration: 'none',
                      display: 'block',
                      '&:hover img': {
                        transform: 'scale(1.06)',
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={col.bannerImageUrl || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'}
                      alt={col.name}
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        transition: 'transform 0.5s ease',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        width: '100%',
                        height: '100%',
                        background: 'linear-gradient(to top, rgba(28,26,26,0.85) 0%, rgba(28,26,26,0.2) 60%, transparent 100%)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        p: 3,
                        color: '#FFFFFF',
                      }}
                    >
                      <Typography variant="h5" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, mb: 0.5 }}>
                        {col.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#E8ABA3', mb: 1, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {col.description}
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, letterSpacing: '0.06em', color: '#D4AF37' }}>
                        DISCOVER EDIT &rarr;
                      </Typography>
                    </Box>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}

      {/* Trending Now Section */}
      <Container maxWidth="xl" sx={{ mb: 8 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
          <Box>
            <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
              MOST COVETED
            </Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem' }, color: '#1C1A1A' }}>
              Trending Formulations
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/products?trending=true"
            variant="text"
            endIcon={<ArrowForwardIcon />}
            sx={{ color: '#B86B60', fontWeight: 600 }}
          >
            Explore All
          </Button>
        </Box>

        <ProductGrid products={trendingProducts.slice(0, 4)} loading={loading} />
      </Container>

      {/* Best Sellers Section */}
      <Container maxWidth="xl" sx={{ mb: 8 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
          <Box>
            <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
              TIMELESS CLASSICS
            </Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem' }, color: '#1C1A1A' }}>
              Iconic Best Sellers
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/products?bestSeller=true"
            variant="text"
            endIcon={<ArrowForwardIcon />}
            sx={{ color: '#B86B60', fontWeight: 600 }}
          >
            View All
          </Button>
        </Box>

        <ProductGrid products={bestSellers.slice(0, 4)} loading={loading} />
      </Container>

      {/* Brands Showcase Carousel / Grid */}
      {brands.length > 0 && (
        <Container maxWidth="xl" sx={{ mb: 8 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
              PRESTIGE HOUSES
            </Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem' } }}>
              Official Brand Partners
            </Typography>
          </Box>

          <Grid container spacing={2}>
            {brands.map((brand) => (
              <Grid item xs={6} sm={4} md={2} key={brand.id}>
                <Card
                  component={Link}
                  to={`/brands/${brand.slug}`}
                  sx={{
                    textAlign: 'center',
                    p: 2,
                    borderRadius: 3,
                    border: '1px solid #EAE3DD',
                    backgroundColor: '#FFFFFF',
                    textDecoration: 'none',
                    display: 'block',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      borderColor: '#B86B60',
                      boxShadow: '0 6px 18px rgba(184, 107, 96, 0.12)',
                    },
                  }}
                >
                  <Avatar
                    src={brand.logoUrl}
                    alt={brand.name}
                    sx={{ width: 60, height: 60, mx: 'auto', mb: 1, backgroundColor: '#FAF7F5' }}
                  />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#1C1A1A' }}>
                    {brand.name}
                  </Typography>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      )}

      {/* VIP WhatsApp Concierge Banner */}
      <Container maxWidth="xl" sx={{ mb: 6 }}>
        <Box
          sx={{
            background: 'linear-gradient(135deg, #1C1A1A 0%, #302626 100%)',
            borderRadius: 4,
            p: { xs: 4, md: 6 },
            color: '#FFFFFF',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={8}>
              <Chip
                label="PERSONALIZED CONSULTATION"
                size="small"
                sx={{
                  backgroundColor: 'rgba(37, 211, 102, 0.2)',
                  color: '#25D366',
                  fontWeight: 700,
                  mb: 1.5,
                }}
              />
              <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', md: '2.5rem' }, mb: 1.5 }}>
                Order Directly on WhatsApp with Our Beauty Advisors
              </Typography>
              <Typography variant="body1" sx={{ color: '#D1C7C1', maxWidth: 620, mb: 3 }}>
                Unsure about your exact foundation undertone or lipstick shade? Send us a message on WhatsApp. Our in-house artists provide personalized shade matching and instant order confirmation.
              </Typography>
              <Button
                component="a"
                href={buildWhatsAppUrl('Hello ROOPMOHOL, I would like personalized shade matching consultation.')}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                size="large"
                startIcon={<WhatsAppIcon />}
                sx={{
                  backgroundColor: '#25D366',
                  color: '#FFFFFF',
                  px: 4,
                  py: 1.5,
                  fontWeight: 700,
                  '&:hover': { backgroundColor: '#1EBE5D' },
                }}
              >
                Chat with Beauty Advisor
              </Button>
            </Grid>
          </Grid>
        </Box>
      </Container>
    </PageContainer>
  );
};
