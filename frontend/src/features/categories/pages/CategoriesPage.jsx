import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Grid, Card, CardContent, Chip, useTheme } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { Hover3DCard } from '../../../components/common/Hover3DCard/Hover3DCard';
import { Button } from '../../../components/common/Button/Button';
import { categoryService } from '../services/categoryService';

export const CategoriesPage = () => {
  const theme = useTheme();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    categoryService
      .getCategories()
      .then(setCategories)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4, md: 5 } }}>
        <Box sx={{ mb: { xs: 3.5, md: 5 }, textAlign: 'center' }}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            REGAL LUXURY
          </Typography>
          <Typography variant="h2" sx={{ color: 'text.primary' }}>
            Beauty &amp; Cosmetic Categories
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 620, mx: 'auto', mt: 1 }}>
            Explore our curated departments ranging from high-potency clinical skincare to runway-grade color makeup.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 1.5, sm: 2.5, md: 3 }}>
          {categories.map((cat) => {
            const imgSrc =
              cat.imageUrl ||
              'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80';

            const catHover = (
              <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box sx={{ height: '42%', minHeight: 110, width: '100%', overflow: 'hidden', borderBottom: '1px solid rgba(232, 171, 163, 0.35)' }}>
                  <Box component="img" src={imgSrc} alt={cat.name} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Box sx={{ p: 1.75, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Chip
                        label="DEPARTMENT"
                        size="small"
                        sx={{
                          height: 20,
                          fontSize: '0.62rem',
                          fontWeight: 700,
                          backgroundColor: 'rgba(232, 171, 163, 0.22)',
                          color: '#F3D2CA',
                        }}
                      />
                      {cat.productCount !== undefined && (
                        <Typography variant="caption" sx={{ color: '#E8ABA3', fontWeight: 700 }}>
                          {cat.productCount} Products
                        </Typography>
                      )}
                    </Box>
                    <Typography variant="h5" sx={{ color: '#FFFFFF', mb: 0.5 }}>
                      {cat.name}
                    </Typography>
                    <Typography
                      variant="caption"
                      sx={{
                        color: 'rgba(247, 238, 232, 0.86)',
                        lineHeight: 1.45,
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {cat.description || 'Discover authentic formulations curated inside this department.'}
                    </Typography>
                  </Box>
                  <Box sx={{ pt: 1 }}>
                    <Button
                      variant="contained"
                      fullWidth
                      endIcon={<ArrowForwardIcon />}
                      sx={{
                        background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
                        color: theme.palette.primary.contrastText,
                      }}
                    >
                      Explore Products
                    </Button>
                  </Box>
                </Box>
              </Box>
            );

            return (
              <Grid item xs={6} sm={4} md={3} key={cat.id}>
                <Hover3DCard
                  borderRadius="18px"
                  isBlurred={hoveredId !== null && hoveredId !== cat.id}
                  onHoverChange={(state) => setHoveredId(state ? cat.id : null)}
                  onClick={() => navigate(`/categories/${cat.slug}`)}
                  hoverOverlay={catHover}
                >
                  <Card
                    sx={{
                      height: '100%',
                      borderRadius: '18px',
                      overflow: 'hidden',
                      border: `1px solid ${theme.palette.divider}`,
                      backgroundColor: theme.palette.background.paper,
                      boxShadow: 'none',
                    }}
                  >
                    <Box sx={{ width: '100%', paddingTop: '100%', position: 'relative', overflow: 'hidden' }}>
                      <Box
                        component="img"
                        src={imgSrc}
                        alt={cat.name}
                        loading="lazy"
                        sx={{
                          position: 'absolute',
                          inset: 0,
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                        }}
                      />
                    </Box>
                    <CardContent sx={{ textAlign: 'center', p: { xs: 1.25, sm: 2 } }}>
                      <Typography variant="h6" sx={{ fontWeight: 700, color: 'text.primary' }}>
                        {cat.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600 }}>
                        EXPLORE PRODUCTS &rarr;
                      </Typography>
                    </CardContent>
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
