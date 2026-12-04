import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Grid, Card, Avatar, Chip, useTheme } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import LanguageIcon from '@mui/icons-material/Language';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { Hover3DCard } from '../../../components/common/Hover3DCard/Hover3DCard';
import { Button } from '../../../components/common/Button/Button';
import { brandService } from '../services/brandService';

export const BrandsPage = () => {
  const theme = useTheme();
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    brandService
      .getBrands()
      .then(setBrands)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4, md: 5 } }}>
        <Box sx={{ mb: { xs: 3.5, md: 5 }, textAlign: 'center' }}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            PRESTIGE HOUSES
          </Typography>
          <Typography variant="h2" sx={{ color: 'text.primary' }}>
            Official Brand Catalog
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620, mx: 'auto', mt: 1 }}>
            Explore iconic global beauty powerhouses and certified authentic luxury cosmetic creators.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
          {brands.map((brand) => {
            const brandHover = (
              <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', height: '100%' }}>
                <Box sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                  <Avatar
                    src={brand.logoUrl}
                    alt={brand.name}
                    sx={{
                      width: 54,
                      height: 54,
                      borderRadius: 2,
                      backgroundColor: '#FAF7F5',
                      border: '1px solid rgba(232, 171, 163, 0.5)',
                      flexShrink: 0,
                    }}
                  />
                  <Box sx={{ minWidth: 0 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, mb: 0.25, flexWrap: 'wrap' }}>
                      <Chip
                        label="OFFICIAL PARTNER"
                        size="small"
                        sx={{
                          height: 18,
                          fontSize: '0.6rem',
                          fontWeight: 700,
                          backgroundColor: 'rgba(232, 171, 163, 0.22)',
                          color: '#F3D2CA',
                        }}
                      />
                      {brand.website && (
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.3, color: '#E8ABA3' }}>
                          <LanguageIcon sx={{ fontSize: 13 }} />
                          <Typography variant="caption" sx={{ fontWeight: 600, fontSize: '0.66rem' }}>
                            Verified
                          </Typography>
                        </Box>
                      )}
                    </Box>
                    <Typography variant="h5" sx={{ color: '#FFFFFF', lineHeight: 1.2 }}>
                      {brand.name}
                    </Typography>
                  </Box>
                </Box>

                <Typography
                  variant="body2"
                  sx={{
                    color: 'rgba(247, 238, 232, 0.88)',
                    lineHeight: 1.45,
                    my: 1,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                  }}
                >
                  {brand.description || 'Certified authentic luxury formulations available at Roopmohal.'}
                </Typography>

                <Button
                  variant="contained"
                  fullWidth
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                    color: theme.palette.primary.contrastText,
                  }}
                >
                  View Brand Products
                </Button>
              </Box>
            );

            return (
              <Grid item xs={12} sm={6} md={4} key={brand.id}>
                <Hover3DCard
                  borderRadius="18px"
                  isBlurred={hoveredId !== null && hoveredId !== brand.id}
                  onHoverChange={(state) => setHoveredId(state ? brand.id : null)}
                  onClick={() => navigate(`/brands/${brand.slug}`)}
                  hoverOverlay={brandHover}
                >
                  <Card
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: { xs: 1.75, sm: 2.5 },
                      p: { xs: 2, sm: 2.5, md: 3 },
                      height: '100%',
                      borderRadius: '18px',
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: theme.palette.background.paper,
                      boxShadow: 'none',
                    }}
                  >
                    <Avatar
                      src={brand.logoUrl}
                      alt={brand.name}
                      sx={{
                        width: { xs: 56, sm: 72 },
                        height: { xs: 56, sm: 72 },
                        borderRadius: 2.5,
                        backgroundColor: theme.palette.subtle || theme.palette.background.default,
                        border: `1px solid ${theme.palette.divider}`,
                        flexShrink: 0,
                      }}
                    />
                    <Box sx={{ minWidth: 0, flex: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {brand.name}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden',
                          mb: 0.5,
                        }}
                      >
                        {brand.description}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
                        VIEW PRODUCTS &rarr;
                      </Typography>
                    </Box>
                  </Card>
                </Hover3DCard>
              </Grid>
            );
          })}
        </Grid>
      </Container>
    </PageContainer>
  );
};
