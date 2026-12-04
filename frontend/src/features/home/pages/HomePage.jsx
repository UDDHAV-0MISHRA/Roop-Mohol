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
  alpha,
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
import LanguageIcon from '@mui/icons-material/Language';
import { Link, useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { Button } from '../../../components/common/Button/Button';
import { BrandLogo } from '../../../components/common/BrandLogo/BrandLogo';
import { Hover3DCard } from '../../../components/common/Hover3DCard/Hover3DCard';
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
  const isDark = theme.palette.mode === 'dark';
  const primaryColor = theme.palette.primary.main;
  const primaryDark = theme.palette.primary.dark;
  const primaryLight = theme.palette.primary.light;
  const navigate = useNavigate();

  const [banners, setBanners] = useState([]);
  const [categories, setCategories] = useState([]);
  const [trendingProducts, setTrendingProducts] = useState([]);
  const [bestSellers, setBestSellers] = useState([]);
  const [collections, setCollections] = useState([]);
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeBannerIndex, setActiveBannerIndex] = useState(0);
  const [hoveredCategoryId, setHoveredCategoryId] = useState(null);
  const [hoveredCollectionId, setHoveredCollectionId] = useState(null);
  const [hoveredBrandId, setHoveredBrandId] = useState(null);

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

  const bannerHoverOverlay = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ height: '38%', width: '100%', overflow: 'hidden', borderBottom: '1px solid rgba(232, 171, 163, 0.35)' }}>
        <Box
          component="img"
          src={
            isMobile && currentBanner.mobileImageUrl
              ? currentBanner.mobileImageUrl
              : currentBanner.desktopImageUrl
          }
          alt={currentBanner.title}
          sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </Box>
      <Box sx={{ p: 2.25, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
            <Chip
              label={`BANNER ${activeBannerIndex + 1} OF ${Math.max(1, banners.length)}`}
              size="small"
              sx={{
                height: 20,
                fontSize: '0.64rem',
                fontWeight: 700,
                backgroundColor: 'rgba(232, 171, 163, 0.22)',
                color: '#F3D2CA',
                border: '1px solid rgba(232, 171, 163, 0.35)',
              }}
            />
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.65)', fontFamily: 'monospace' }}>
              {currentBanner.buttonLink || '/products'}
            </Typography>
          </Box>
          <Typography variant="h4" sx={{ color: '#FFFFFF', mb: 0.5 }}>
            {currentBanner.title}
          </Typography>
          <Typography
            variant="body2"
            sx={{
              color: 'rgba(247, 238, 232, 0.86)',
              lineHeight: 1.45,
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
            }}
          >
            {currentBanner.subtitle}
          </Typography>
        </Box>

        <Box sx={{ pt: 1 }}>
          {banners.length > 1 && (
            <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap', mb: 1.25 }}>
              {banners.map((b, idx) => (
                <Chip
                  key={b.id || idx}
                  label={`#${idx + 1}`}
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveBannerIndex(idx);
                  }}
                  sx={{
                    height: 22,
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    backgroundColor:
                      activeBannerIndex === idx ? '#C6897E' : 'rgba(255,255,255,0.12)',
                    color: '#FFFFFF',
                  }}
                />
              ))}
            </Box>
          )}
          <Button
            component={Link}
            to={currentBanner.buttonLink || '/products'}
            variant="contained"
            fullWidth
            endIcon={<ArrowForwardIcon />}
            sx={{
              background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryDark} 100%)`,
              color: theme.palette.primary.contrastText,
            }}
          >
            {currentBanner.buttonText || 'EXPLORE COLLECTION'}
          </Button>
        </Box>
      </Box>
    </Box>
  );

  return (
    <PageContainer>
      {/* Editorial Hero Banner Section */}
      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 'auto', sm: 500, md: 600 },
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

        <Container
          maxWidth="xl"
          sx={{
            position: 'relative',
            zIndex: 2,
            pt: { xs: 5, sm: 7, md: 9 },
            pb: { xs: banners.length > 1 ? 8 : 6, sm: 8, md: 9 },
          }}
        >
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={7}>
              <Chip
                icon={<SparklesIcon sx={{ fontSize: '14px !important', color: `${primaryLight} !important` }} />}
                label="ROOPMOHAL • COSMETICS & BEAUTY"
                size="small"
                sx={{
                  backgroundColor: alpha(primaryColor, 0.2),
                  color: '#F8ECE8',
                  border: `1px solid ${alpha(primaryLight, 0.4)}`,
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
                  color: '#FCF7F3',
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
                  lineHeight: 1.65,
                  mb: 4,
                  maxWidth: 540,
                }}
              >
                {currentBanner.subtitle}
              </Typography>

              <Box sx={{ display: 'flex', gap: { xs: 1.25, sm: 2 }, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  to={currentBanner.buttonLink || '/products'}
                  variant="contained"
                  size="large"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    borderRadius: '999px',
                    background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryDark} 100%)`,
                    color: theme.palette.primary.contrastText,
                    px: { xs: 3, sm: 4 },
                    width: { xs: '100%', sm: 'auto' },
                    boxShadow: `0 10px 26px ${alpha(primaryColor, 0.36)}`,
                    '&:hover': {
                      background: `linear-gradient(135deg, ${primaryDark} 0%, ${primaryColor} 100%)`,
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
                    px: { xs: 2.5, sm: 3.25 },
                    width: { xs: '100%', sm: 'auto' },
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

            {/* Right 3D Interactive Banner Showcase Card */}
            <Grid item xs={12} md={5} sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'flex-end' }}>
              <Hover3DCard
                borderRadius="28px"
                hoverOverlay={bannerHoverOverlay}
                sx={{ width: '100%', maxWidth: 370 }}
              >
                <Paper
                  elevation={0}
                  sx={{
                    width: '100%',
                    p: 4,
                    borderRadius: '28px',
                    textAlign: 'center',
                    background:
                      'linear-gradient(155deg, rgba(251, 246, 241, 0.14) 0%, rgba(251, 246, 241, 0.05) 100%)',
                    backdropFilter: 'blur(18px)',
                    WebkitBackdropFilter: 'blur(18px)',
                    border: '1px solid rgba(242, 200, 190, 0.28)',
                    boxShadow: 'none',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
                    <BrandLogo variant="stacked" size="lg" dark markHeight={86} />
                  </Box>
                  <Typography
                    variant="body2"
                    sx={{
                      color: 'rgba(247, 238, 232, 0.86)',
                      lineHeight: 1.6,
                      mb: 2.5,
                    }}
                  >
                    Hover to preview active banner details, or browse our curated skincare, lip couture, and artisanal fragrances.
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
              </Hover3DCard>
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
      <Container maxWidth="xl" sx={{ mt: { xs: 2.5, md: -4 }, position: 'relative', zIndex: 4, mb: { xs: 4, md: 6 } }}>
        <Paper
          elevation={0}
          sx={{
            p: { xs: 2, sm: 2.5, md: 3 },
            borderRadius: { xs: '18px', md: '22px' },
            backgroundColor: theme.palette.subtle || theme.palette.background.paper,
            border: `1px solid ${theme.palette.divider}`,
            boxShadow: isDark ? '0 14px 36px rgba(0, 0, 0, 0.35)' : '0 14px 36px rgba(48, 34, 29, 0.07)',
          }}
        >
          <Grid container spacing={{ xs: 2, md: 2.5 }}>
            {BEAUTY_PILLARS.map((pillar) => (
              <Grid item xs={6} md={3} key={pillar.title}>
                <Box
                  sx={{
                    display: 'flex',
                    flexDirection: { xs: 'column', sm: 'row' },
                    alignItems: 'center',
                    textAlign: { xs: 'center', sm: 'left' },
                    gap: { xs: 1, sm: 1.5 },
                  }}
                >
                  <Box
                    sx={{
                      width: { xs: 38, sm: 44 },
                      height: { xs: 38, sm: 44 },
                      borderRadius: '50%',
                      backgroundColor: alpha(primaryColor, 0.14),
                      color: primaryColor,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {pillar.icon}
                  </Box>
                  <Box sx={{ minWidth: 0 }}>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700, color: 'text.primary', lineHeight: 1.25 }}>
                      {pillar.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: 'text.secondary', display: 'block', lineHeight: 1.3 }}>
                      {pillar.subtitle}
                    </Typography>
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Paper>
      </Container>

      {/* Quick Category 3D Showcase Section */}
      <Container maxWidth="xl" sx={{ mt: { xs: 2, md: 4 }, mb: { xs: 5, md: 8 } }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            CURATED BEAUTY
          </Typography>
          <Typography variant="h3" sx={{ color: 'text.primary' }}>
            Explore by Category
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 1.5, sm: 2.5 }}>
          {categories.slice(0, 6).map((cat) => {
            const catHover = (
              <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box sx={{ height: '38%', minHeight: 54, width: '100%', overflow: 'hidden', borderBottom: '1px solid rgba(232, 171, 163, 0.35)' }}>
                  <Box
                    component="img"
                    src={cat.imageUrl || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=400&q=80'}
                    alt={cat.name}
                    sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </Box>
                <Box sx={{ p: 1.25, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: '1rem', color: '#FFFFFF', lineHeight: 1.15, mb: 0.35 }}>
                      {cat.name}
                    </Typography>
                    {cat.description && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'rgba(247, 238, 232, 0.84)',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          lineHeight: 1.3,
                          fontSize: '0.68rem',
                        }}
                      >
                        {cat.description}
                      </Typography>
                    )}
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 0.5 }}>
                    <Typography variant="caption" sx={{ color: '#E8ABA3', fontWeight: 700, fontSize: '0.66rem' }}>
                      {cat.productCount !== undefined ? `${cat.productCount} Items` : 'Curated'}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.68rem' }}>
                      Explore &rarr;
                    </Typography>
                  </Box>
                </Box>
              </Box>
            );

            return (
              <Grid item xs={6} sm={4} md={2} key={cat.id}>
                <Hover3DCard
                  borderRadius="18px"
                  isBlurred={hoveredCategoryId !== null && hoveredCategoryId !== cat.id}
                  onHoverChange={(state) => setHoveredCategoryId(state ? cat.id : null)}
                  onClick={() => navigate(`/categories/${cat.slug}`)}
                  hoverOverlay={catHover}
                >
                  <Card
                    sx={{
                      textAlign: 'center',
                      p: { xs: 1.5, sm: 2.25 },
                      height: '100%',
                      borderRadius: '18px',
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: theme.palette.background.paper,
                      boxShadow: 'none',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Avatar
                      src={cat.imageUrl}
                      alt={cat.name}
                      sx={{
                        width: { xs: 68, sm: 80 },
                        height: { xs: 68, sm: 80 },
                        border: `2px solid ${theme.palette.divider}`,
                        mb: 1.25,
                        backgroundColor: theme.palette.subtle || theme.palette.background.default,
                      }}
                    />
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 600,
                        color: 'text.primary',
                        textAlign: 'center',
                      }}
                    >
                      {cat.name}
                    </Typography>
                  </Card>
                </Hover3DCard>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* Featured Collections 3D Showcase */}
      {collections.length > 0 && (
        <Box sx={{ backgroundColor: theme.palette.subtle || theme.palette.background.paper, py: { xs: 5, md: 8 }, mb: { xs: 5, md: 8 }, borderTop: `1px solid ${theme.palette.divider}`, borderBottom: `1px solid ${theme.palette.divider}` }}>
          <Container maxWidth="xl">
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: { xs: 3, md: 4 }, flexWrap: 'wrap', gap: 2 }}>
              <Box>
                <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
                  EDITORIAL CURATIONS
                </Typography>
                <Typography variant="h3" sx={{ color: 'text.primary' }}>
                  Signature Collections
                </Typography>
              </Box>
              <Button
                component={Link}
                to="/collections"
                variant="text"
                endIcon={<ArrowForwardIcon />}
                sx={{ color: 'primary.main', fontWeight: 600 }}
              >
                View All
              </Button>
            </Box>

            <Grid container spacing={3}>
              {collections.slice(0, 3).map((col) => {
                const colImg =
                  col.bannerImageUrl ||
                  'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80';

                const colHover = (
                  <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                    <Box sx={{ height: '42%', width: '100%', overflow: 'hidden', borderBottom: '1px solid rgba(232, 171, 163, 0.35)' }}>
                      <Box component="img" src={colImg} alt={col.name} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </Box>
                    <Box sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                          <Chip
                            label="SIGNATURE EDIT"
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.64rem',
                              fontWeight: 700,
                              backgroundColor: 'rgba(232, 171, 163, 0.22)',
                              color: '#F3D2CA',
                            }}
                          />
                          <Typography variant="caption" sx={{ color: '#E8ABA3', fontWeight: 700 }}>
                            {col.productCount ?? 0} Curated Items
                          </Typography>
                        </Box>
                        <Typography variant="h4" sx={{ color: '#FFFFFF', mb: 0.5 }}>
                          {col.name}
                        </Typography>
                        <Typography
                          variant="body2"
                          sx={{
                            color: 'rgba(247, 238, 232, 0.88)',
                            lineHeight: 1.45,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {col.description || 'Handcrafted cosmetic curation tailored for signature radiance.'}
                        </Typography>
                      </Box>

                      <Box sx={{ pt: 1 }}>
                        <Button
                          component={Link}
                          to={`/collections/${col.slug}`}
                          variant="contained"
                          fullWidth
                          endIcon={<ArrowForwardIcon />}
                          sx={{
                            background: `linear-gradient(135deg, ${primaryColor} 0%, ${primaryDark} 100%)`,
                            color: theme.palette.primary.contrastText,
                          }}
                        >
                          Discover Edit
                        </Button>
                      </Box>
                    </Box>
                  </Box>
                );

                return (
                  <Grid item xs={12} sm={6} md={4} key={col.id}>
                    <Hover3DCard
                      borderRadius="20px"
                      isBlurred={hoveredCollectionId !== null && hoveredCollectionId !== col.id}
                      onHoverChange={(state) => setHoveredCollectionId(state ? col.id : null)}
                      onClick={() => navigate(`/collections/${col.slug}`)}
                      hoverOverlay={colHover}
                      sx={{ height: { xs: 250, sm: 290, md: 330 } }}
                    >
                      <Card
                        sx={{
                          position: 'relative',
                          height: '100%',
                          borderRadius: '20px',
                          overflow: 'hidden',
                          border: '1px solid rgba(213, 155, 142, 0.25)',
                          boxShadow: 'none',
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
                          <Typography variant="h5" sx={{ color: '#FFFFFF', mb: 0.5 }}>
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
                    </Hover3DCard>
                  </Grid>
                );
              })}
            </Grid>
          </Container>
        </Box>
      )}

      {/* Trending Now Section */}
      <Container maxWidth="xl" sx={{ mb: { xs: 5, md: 8 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: { xs: 3, md: 4 }, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
              MOST COVETED
            </Typography>
            <Typography variant="h3" sx={{ color: 'text.primary' }}>
              Trending Formulations
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/products?trending=true"
            variant="text"
            endIcon={<ArrowForwardIcon />}
            sx={{ color: 'primary.main', fontWeight: 600 }}
          >
            Explore All
          </Button>
        </Box>

        <ProductGrid products={trendingProducts.slice(0, 4)} loading={loading} />
      </Container>

      {/* Best Sellers Section */}
      <Container maxWidth="xl" sx={{ mb: { xs: 5, md: 8 } }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: { xs: 3, md: 4 }, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
              TIMELESS CLASSICS
            </Typography>
            <Typography variant="h3" sx={{ color: 'text.primary' }}>
              Iconic Best Sellers
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/products?bestSeller=true"
            variant="text"
            endIcon={<ArrowForwardIcon />}
            sx={{ color: 'primary.main', fontWeight: 600 }}
          >
            View All
          </Button>
        </Box>

        <ProductGrid products={bestSellers.slice(0, 4)} loading={loading} />
      </Container>

      {/* Brands 3D Showcase Grid */}
      {brands.length > 0 && (
        <Container maxWidth="xl" sx={{ mb: { xs: 5, md: 8 } }}>
          <Box sx={{ textAlign: 'center', mb: { xs: 3, md: 4 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
              PRESTIGE HOUSES
            </Typography>
            <Typography variant="h3" sx={{ color: 'text.primary' }}>
              Official Brand Partners
            </Typography>
          </Box>

          <Grid container spacing={{ xs: 1.5, sm: 2.5 }}>
            {brands.map((brand) => {
              const brandHover = (
                <Box sx={{ p: 1.35, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                  <Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.65 }}>
                      <Avatar
                        src={brand.logoUrl}
                        alt={brand.name}
                        sx={{ width: 34, height: 34, backgroundColor: '#FAF7F5', border: '1px solid rgba(232,171,163,0.5)' }}
                      />
                      <Typography variant="subtitle2" sx={{ fontFamily: "'Cormorant Garamond', Georgia, serif", fontWeight: 700, fontSize: '1rem', color: '#FFFFFF', lineHeight: 1.15 }}>
                        {brand.name}
                      </Typography>
                    </Box>
                    {brand.description && (
                      <Typography
                        variant="caption"
                        sx={{
                          color: 'rgba(247, 238, 232, 0.85)',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          lineHeight: 1.35,
                          fontSize: '0.68rem',
                        }}
                      >
                        {brand.description}
                      </Typography>
                    )}
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pt: 0.75 }}>
                    {brand.website ? (
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4, color: '#E8ABA3' }}>
                        <LanguageIcon sx={{ fontSize: 12 }} />
                        <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.66rem' }}>Official</Typography>
                      </Box>
                    ) : (
                      <span />
                    )}
                    <Typography variant="caption" sx={{ color: '#FFFFFF', fontWeight: 700, fontSize: '0.68rem' }}>
                      Catalog &rarr;
                    </Typography>
                  </Box>
                </Box>
              );

              return (
                <Grid item xs={6} sm={4} md={2} key={brand.id}>
                  <Hover3DCard
                    borderRadius="18px"
                    isBlurred={hoveredBrandId !== null && hoveredBrandId !== brand.id}
                    onHoverChange={(state) => setHoveredBrandId(state ? brand.id : null)}
                    onClick={() => navigate(`/brands/${brand.slug}`)}
                    hoverOverlay={brandHover}
                  >
                    <Card
                      sx={{
                        textAlign: 'center',
                        p: { xs: 1.5, sm: 2.25 },
                        height: '100%',
                        borderRadius: '18px',
                        border: `1px solid ${theme.palette.divider}`,
                        backgroundColor: theme.palette.background.paper,
                        boxShadow: 'none',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Avatar
                        src={brand.logoUrl}
                        alt={brand.name}
                        sx={{ width: { xs: 52, sm: 64 }, height: { xs: 52, sm: 64 }, mx: 'auto', mb: 1.25, backgroundColor: theme.palette.subtle || theme.palette.background.default }}
                      />
                      <Typography variant="subtitle2" sx={{ fontWeight: 600, color: 'text.primary' }}>
                        {brand.name}
                      </Typography>
                    </Card>
                  </Hover3DCard>
                </Grid>
              );
            })}
          </Grid>
        </Container>
      )}

      {/* VIP WhatsApp Concierge Banner */}
      <Container maxWidth="xl" sx={{ mb: { xs: 3, md: 6 } }}>
        <Box
          sx={{
            background: 'linear-gradient(135deg, #241E1D 0%, #382A28 55%, #4B3532 100%)',
            borderRadius: { xs: '20px', md: '24px' },
            p: { xs: 3, sm: 4, md: 6 },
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
              <Typography variant="h3" sx={{ mb: 1.5, color: '#FFFFFF' }}>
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
                  px: { xs: 3, sm: 4 },
                  width: { xs: '100%', sm: 'auto' },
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
