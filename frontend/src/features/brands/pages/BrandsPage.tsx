import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Grid, Card, Avatar } from '@mui/material';
import { Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { brandService } from '../services/brandService';
import { Brand } from '../../../types/brand';

export const BrandsPage: React.FC = () => {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    brandService
      .getBrands()
      .then(setBrands)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: 5 }}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
            PRESTIGE HOUSES
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', sm: '2.75rem' }, color: '#1C1A1A' }}>
            Official Brand Catalog
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mt: 1 }}>
            Explore iconic global beauty powerhouses and certified authentic luxury cosmetic creators.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {brands.map((brand) => (
            <Grid item xs={12} sm={6} md={4} key={brand.id}>
              <Card
                component={Link}
                to={`/brands/${brand.slug}`}
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 2.5,
                  p: 3,
                  borderRadius: 3,
                  textDecoration: 'none',
                  border: '1px solid #EAE3DD',
                  backgroundColor: '#FFFFFF',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: '#B86B60',
                    boxShadow: '0 10px 25px rgba(184, 107, 96, 0.15)',
                  },
                }}
              >
                <Avatar
                  src={brand.logoUrl}
                  alt={brand.name}
                  sx={{
                    width: 72,
                    height: 72,
                    borderRadius: 2,
                    backgroundColor: '#FAF7F5',
                    border: '1px solid #EAE3DD',
                  }}
                />
                <Box>
                  <Typography variant="h6" sx={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#1C1A1A' }}>
                    {brand.name}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      fontSize: '0.8rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      mb: 0.5,
                    }}
                  >
                    {brand.description}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#B86B60', fontWeight: 600 }}>
                    VIEW PRODUCTS &rarr;
                  </Typography>
                </Box>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </PageContainer>
  );
};
