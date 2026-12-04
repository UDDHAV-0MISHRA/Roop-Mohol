import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Grid, Card, Chip, useTheme } from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useNavigate } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { Hover3DCard } from '../../../components/common/Hover3DCard/Hover3DCard';
import { Button } from '../../../components/common/Button/Button';
import { collectionService } from '../services/collectionService';

export const CollectionsPage = () => {
  const theme = useTheme();
  const [collections, setCollections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hoveredId, setHoveredId] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    collectionService
      .getCollections()
      .then(setCollections)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: { xs: 3, sm: 4, md: 5 } }}>
        <Box sx={{ mb: { xs: 3.5, md: 5 }, textAlign: 'center' }}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            EDITORIAL EDITS
          </Typography>
          <Typography variant="h2" sx={{ color: 'text.primary' }}>
            Signature Curated Collections
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, mx: 'auto', mt: 1 }}>
            Thematic beauty edits crafted for weddings, festive galas, and effortless everyday radiance.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 2.5, md: 4 }}>
          {collections.map((col) => {
            const imgSrc =
              col.bannerImageUrl ||
              'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80';

            const colHover = (
              <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <Box sx={{ height: '45%', width: '100%', overflow: 'hidden', borderBottom: '1px solid rgba(232, 171, 163, 0.35)' }}>
                  <Box component="img" src={imgSrc} alt={col.name} sx={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </Box>
                <Box sx={{ p: 2.25, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.75 }}>
                      <Chip
                        label="CURATED COLLECTION"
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
                        {col.productCount || 0} Products
                      </Typography>
                    </Box>
                    <Typography variant="h4" sx={{ color: '#FFFFFF', mb: 0.5 }}>
                      {col.name}
                    </Typography>
                    <Typography variant="body2" sx={{ color: 'rgba(247, 238, 232, 0.88)', lineHeight: 1.5 }}>
                      {col.description || 'Explore this signature Roopmohal edit curated across luxury houses.'}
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
                      Explore Edit ({col.productCount || 0} Products)
                    </Button>
                  </Box>
                </Box>
              </Box>
            );

            return (
              <Grid item xs={12} md={6} key={col.id}>
                <Hover3DCard
                  borderRadius="20px"
                  isBlurred={hoveredId !== null && hoveredId !== col.id}
                  onHoverChange={(state) => setHoveredId(state ? col.id : null)}
                  onClick={() => navigate(`/collections/${col.slug}`)}
                  hoverOverlay={colHover}
                  sx={{ height: { xs: 250, sm: 310, md: 380 } }}
                >
                  <Card
                    sx={{
                      position: 'relative',
                      height: '100%',
                      borderRadius: '20px',
                      overflow: 'hidden',
                      border: `1px solid ${theme.palette.divider}`,
                      boxShadow: 'none',
                    }}
                  >
                    <Box
                      component="img"
                      src={imgSrc}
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
                          'linear-gradient(to top, rgba(28,26,26,0.9) 0%, rgba(28,26,26,0.3) 50%, transparent 100%)',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'flex-end',
                        p: { xs: 3, sm: 4 },
                        color: '#FFFFFF',
                      }}
                    >
                      <Typography variant="h4" sx={{ color: '#FFFFFF', mb: 1 }}>
                        {col.name}
                      </Typography>
                      <Typography variant="body2" sx={{ color: '#E8ABA3', mb: 2, maxWidth: 480 }}>
                        {col.description}
                      </Typography>
                      <Typography variant="subtitle2" sx={{ color: '#F3D2CA', fontWeight: 700, letterSpacing: '0.06em' }}>
                        EXPLORE EDIT ({col.productCount || 0} PRODUCTS) &rarr;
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
