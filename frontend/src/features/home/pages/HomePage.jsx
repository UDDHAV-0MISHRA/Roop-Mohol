import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Grid,
  Card,
  Avatar,
  Chip,
  Paper,
  useTheme,
  useMediaQuery,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import SparklesIcon from '@mui/icons-material/AutoAwesome';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined';
import FaceRetouchingNaturalOutlinedIcon from '@mui/icons-material/FaceRetouchingNaturalOutlined';
import { Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { Button } from '../../../components/common/Button/Button';
import { BrandLogo } from '../../../components/common/BrandLogo/BrandLogo';
import { ProductGrid } from '../../../components/product/ProductGrid/ProductGrid';
import { bannerService } from '../../banners/services/bannerService';
import { categoryService } from '../../categories/services/categoryService';
import { productService } from '../../products/services/productService';
import { collectionService } from '../../collections/services/collectionService';
import { brandService } from '../../brands/services/brandService';
import { buildWhatsAppUrl } from '../../../components/layout/WhatsAppButton/WhatsAppButton';

const BEAUTY_PILLARS = [
  {
    icon: <VerifiedOutlinedIcon sx={{ fontSize: 22 }} />,
    title: '100% Authentic',
    subtitle: 'Direct from certified luxury houses',
  },
  {
    icon: <SpaOutlinedIcon sx={{ fontSize: 22 }} />,
    title: 'Clean Formulations',
    subtitle: 'Dermatologically tested & skin-safe',
  },
  {
    icon: <FaceRetouchingNaturalOutlinedIcon sx={{ fontSize: 22 }} />,
    title: 'Shade Concierge',
    subtitle: 'Personalized undertone matching',
  },
  {
    icon: <LocalShippingOutlinedIcon sx={{ fontSize: 22 }} />,
    title: 'Express Delivery',
    subtitle: 'Temperature-safe luxury transit',
  },
];

export const HomePage = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [collections, setCollections] = useState([]);
  const [brands, setBrands] = useState([]);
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
    title: 'Enhancing Your Timeless Glow',
    subtitle:
      'Discover Roopmohal’s handcrafted couture cosmetics, luminous skincare elixirs, and signature fragrances tailored for modern radiance.',
    desktopImageUrl:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1600&q=85',
    mobileImageUrl:
      'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80',
    buttonText: 'EXPLORE COLLECTION',
    buttonLink: '/products',
  };

  return (
    <PageContainer>
      {/* Editorial Hero Banner Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 500, sm: 560, md: 630 },
          display: 'flex',
          alignItems: 'center',
          backgroundColor: '#1E1A19',
          overflow: 'hidden',
        }}
      >
        {/* Background Image with Warm Rose-Obsidian Overlay */}
        <Box
          component="img"
          src={
            isMobile && currentBanner.mobileImageUrl
              ? currentBanner.mobileImageUrl
              : currentBanner.desktopImageUrl
          }
          alt={currentBanner.title}
          sx={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            opacity: 0.6,
            transition: 'opacity 0.8s ease',
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(108deg, rgba(28, 24, 23, 0.94) 0%, rgba(42, 33, 31, 0.78) 52%, rgba(28, 24, 23, 0.28) 100%)',
          }}
        />

        {/* Subtle Rose-Gold Ambient Glow */}
        <Box
          aria-hidden="true"
          sx={{
            position: 'absolute',
            top: '-15%',
            right: '8%',
            width: 420,
            height: 420,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(213, 155, 142, 0.24) 0%, transparent 70%)',
            filter: 'blur(40px)',
            pointerEvents: 'none',
          }}
        />

        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2, py: { xs: 6, md: 9 } }}>
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Chip
                icon={<SparklesIcon sx={{ fontSize: '14px !important', color: '#E8B8AD !important' }} />}
                label="ROOPMOHAL • COSMETICS & BEAUTY"
                size="small"
                sx={{
                  backgroundColor: 'rgba(213, 155, 142, 0.16)',
                  color: '#F3D2CA',
                  border: '1px solid rgba(213, 155, 142, 0.35)',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  fontSize: '0.72rem',
                  mb: 2.5,
                  px: 0.5,
                }}
              />

              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '2.25rem', sm: '3.1rem', md: '3.85rem' },
                  color: '#FCF7F3',
                  lineHeight: 1.12,
                  mb: 2.25,
                  textShadow: '0 4px 18px rgba(0,0,0,0.35)',
                }}
              >
                {currentBanner.title}
              </Typography>

              <Typography
                variant="body1"
                sx={{
                  color: '#E2D8D2',
                  fontSize: { xs: '0.98rem', md: '1.15rem' },
                  lineHeight: 1.65,
                  mb: 4,
                  maxWidth: 540,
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
                    borderRadius: '999px',
                    background: 'linear-gradient(135deg, #C6897E 0%, #B46E62 100%)',
                    color: '#FFFFFF',
                    px: 4,
                    py: 1.5,
                    fontSize: '0.95rem',
                    boxShadow: '0 10px 26px rgba(184, 107, 96, 0.35)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #B8766A 0%, #9E5A4E 100%)',
                    },
                  }}
                >
                  {currentBanner.buttonText || 'EXPLORE COLLECTION'}
                </Button>

                <Button
                  component="a"
                  href={buildWhatsAppUrl(
                    'Hello ROOPMOHAL, I would like to explore your latest luxury cosmetics collection.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outlined"
                  size="large"
                  startIcon={<WhatsAppIcon />}
                  sx={{
                    borderRadius: '999px',
                    color: '#FCF7F3',
                    borderColor: 'rgba(255,255,255,0.38)',
                    backgroundColor: 'rgba(255,255,255,0.06)',
                    backdropFilter: 'blur(8px)',
                    px: 3.25,
                    py: 1.5,
                    '&:hover': {
                      borderColor: '#25D366',
                      backgroundColor: 'rgba(37, 211, 102, 0.14)',
                    },
                  }}
                >
                  WhatsApp Order
                </Button>
              </Box>
            </Grid>

            {/* Right Editorial Brand Crest Card */}
            <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end' }}>
              <Paper
                elevation={0}
                sx={{
                  width: '100%',
                  maxWidth: 360,
                  p: 4,
                  borderRadius: '28px',
                  textAlign: 'center',
                  background:
                    'linear-gradient(155deg, rgba(251, 246, 241, 0.12) 0%, rgba(251, 246, 241, 0.04) 100%)',
                  backdropFilter: 'blur(18px)',
                  WebkitBackdropFilter: 'blur(18px)',
                  border: '1px solid rgba(242, 200, 190, 0.25)',
                  boxShadow: '0 24px 50px rgba(0, 0, 0, 0.35)',
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                  <BrandLogo variant="stacked" size="lg" dark markHeight={88} />
                </Box>
                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(247, 238, 232, 0.82)',
                    fontSize: '0.86rem',
                    lineHeight: 1.6,
                    mb: 2.5,
                  }}
                >
                  Curated skincare, high-pigment lip couture, and artisanal fragrances crafted to illuminate your natural beauty.
                </Typography>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, flexWrap: 'wrap' }}>
                  {['Skincare', 'Lip Couture', 'Serums', 'Fragrance'].map((tag) => (
                    <Chip
                      key={tag}
                      component={Link}
                      to={`/products?search=${encodeURIComponent(tag)}`}
                      clickable
                      label={tag}
                      size="small"
                      sx={{
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                        color: '#F7EDE6',
                        border: '1px solid rgba(255, 255, 255, 0.18)',
                        fontSize: '0.75rem',
                        '&:hover': {
                          backgroundColor: 'rgba(198, 137, 126, 0.35)',
                          borderColor: '#E8ABA3',
                        },
                      }}
                    />
                  ))}
                </Box>
              </Paper>
            </Grid>
          </Grid>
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
                  backgroundColor:
                    activeBannerIndex === index ? '#E8B8AD' : 'rgba(255,255,255,0.4)',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              />
            ))}
          </Box>
        )}
      </Box>

      {/* Beauty Pillars Strip */}
      <Container maxWidth="xl" sx={{ mt: { xs: 3, md: -4 }, position: 'relative', zIndex: 4, mb: 6 }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, md: 3 },
            borderRadius: '22px',
            backgroundColor: '#FBF6F1',
            border: '1px solid #EAE0D8',
            boxShadow: '0 14px 36px rgba(48, 34, 29, 0.07)',
          }}
        >
          <Grid container spacing={2.5}>
            {BEAUTY_PILLARS.map((pillar) => (
              <Grid item xs={6} md={3} key={pillar.title}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Box
                    sx={{
                      width: 44,
                      height: 44,
                      borderRadius: '50%',
                      backgroundColor: '#F4E4DF',
                      color: '#B86B60',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {pillar.icon}
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: '#24201F', lineHeight: 1.25 }}>
                      {pillar.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#756B66', display: 'block', lineHeight: 1.3 }}>
                      {pillar.subtitle}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>

      {/* Quick Category Icons Section */}
      <Container maxWidth="xl" sx={{ mt: { xs: 2, md: 4 }, mb: 7 }}>
        <Box sx={{ textAlign: 'center', mb: 3.5 }}>
          <Typography
            variant="overline"
            sx={{
              letterSpacing: '0.18em',
              color: '#B86B60',
              fontWeight: 700,
              display: 'block',
            }}
          >
            CURATED BEAUTY
          </Typography>
          <Typography variant="h4" sx={{ fontSize: { xs: '1.5rem', md: '2rem' }, color: '#24201F' }}>
            Explore by Category
          </Typography>
        </Box>

        <Box
          sx={{
            display: 'flex',
            gap: { xs: 2, sm: 3, md: 4.5 },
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
                minWidth: { xs: 84, sm: 108 },
                textDecoration: 'none',
                transition: 'transform 0.25s ease',
                '&:hover': {
                  transform: 'translateY(-4px)',
                  '& .cat-avatar': {
                    borderColor: '#B86B60',
                    boxShadow: '0 10px 24px rgba(184, 107, 96, 0.26)',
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
                  width: { xs: 72, sm: 88 },
                  height: { xs: 72, sm: 88 },
                  border: '2px solid #E8DCD4',
                  mb: 1.25,
                  transition: 'all 0.25s ease',
                  backgroundColor: '#FBF6F1',
                }}
              />
              <Typography
                className="cat-name"
                variant="body2"
                sx={{
                  fontWeight: 600,
                  fontSize: { xs: '0.8rem', sm: '0.9rem' },
                  color: '#24201F',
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
        <Box sx={{ backgroundColor: '#F5ECE6', py: 8, mb: 8, borderTop: '1px solid #EAE0D8', borderBottom: '1px solid #EAE0D8' }}>
          <Container maxWidth="xl">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: 4 }}>
              <Box>
                <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
                  EDITORIAL CURATIONS
                </Typography>
                <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem' }, color: '#24201F' }}>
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
                      height: 330,
                      borderRadius: '20px',
                      overflow: 'hidden',
                      textDecoration: 'none',
                      display: 'block',
                      border: '1px solid rgba(213, 155, 142, 0.25)',
                      '&:hover img': {
                        transform: 'scale(1.06)',
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={
                        col.bannerImageUrl ||
                        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
                      }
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
                        inset: 0,
                        background:
                          'linear-gradient(to top, rgba(28,24,23,0.88) 0%, rgba(28,24,23,0.24) 60%, transparent 100%)',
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
                      <Typography
                        variant="body2"
                        sx={{
                          color: '#E8ABA3',
                          mb: 1,
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                        }}
                      >
                        {col.description}
                      </Typography>
                      <Typography variant="caption" sx={{ fontWeight: 600, letterSpacing: '0.08em', color: '#F3D2CA' }}>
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
            <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem' }, color: '#24201F' }}>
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
            <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem' }, color: '#24201F' }}>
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

      {/* Brands Showcase Grid */}
      {brands.length > 0 && (
        <Container maxWidth="xl" sx={{ mb: 8 }}>
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
              PRESTIGE HOUSES
            </Typography>
            <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', sm: '2.5rem' }, color: '#24201F' }}>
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
                    p: 2.25,
                    borderRadius: '18px',
                    border: '1px solid #EAE0D8',
                    backgroundColor: '#FFFFFF',
                    textDecoration: 'none',
                    display: 'block',
                    transition: 'all 0.25s ease',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      borderColor: '#B86B60',
                      boxShadow: '0 8px 22px rgba(184, 107, 96, 0.14)',
                    },
                  }}
                >
                  <Avatar
                    src={brand.logoUrl}
                    alt={brand.name}
                    sx={{ width: 60, height: 60, mx: 'auto', mb: 1, backgroundColor: '#FBF6F1' }}
                  />
                  <Typography variant="subtitle2" sx={{ fontWeight: 600, color: '#24201F' }}>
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
            background: 'linear-gradient(135deg, #241E1D 0%, #382A28 55%, #4B3532 100%)',
            borderRadius: '24px',
            p: { xs: 4, md: 6 },
            color: '#FFFFFF',
            position: 'relative',
            overflow: 'hidden',
            border: '1px solid rgba(213, 155, 142, 0.22)',
          }}
        >
          {/* Subtle Watermark Logo */}
          <Box
            aria-hidden="true"
            sx={{
              display: { xs: 'none', md: 'flex' },
              position: 'absolute',
              right: 48,
              top: '50%',
              transform: 'translateY(-50%)',
              opacity: 0.16,
              pointerEvents: 'none',
            }}
          >
            <BrandLogo variant="mark" markHeight={180} />
          </Box>

          <Grid container spacing={4} alignItems="center" sx={{ position: 'relative', zIndex: 1 }}>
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
              <Typography variant="h3" sx={{ fontSize: { xs: '1.75rem', md: '2.45rem' }, mb: 1.5 }}>
                Order Directly on WhatsApp with Our Beauty Advisors
              </Typography>
              <Typography variant="body1" sx={{ color: '#D7CCC6', maxWidth: 620, mb: 3 }}>
                Unsure about your exact foundation undertone or lipstick shade? Send us a message on WhatsApp. Our in-house artists provide personalized shade matching and instant order confirmation.
              </Typography>
              <Button
                component="a"
                href={buildWhatsAppUrl(
                  'Hello ROOPMOHAL, I would like personalized shade matching consultation.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                variant="contained"
                size="large"
                startIcon={<WhatsAppIcon />}
                sx={{
                  borderRadius: '999px',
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
