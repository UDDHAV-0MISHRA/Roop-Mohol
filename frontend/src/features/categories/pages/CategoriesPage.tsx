import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Grid, Card, CardContent } from '@mui/material';
import { Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { categoryService } from '../services/categoryService';
import { Category } from '../../../types/category';

export const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoryService
      .getCategories()
      .then(setCategories)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: 5 }}>
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
            REGAL LUXURY
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', sm: '2.75rem' }, color: '#1C1A1A' }}>
            Beauty &amp; Cosmetic Categories
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 600, mx: 'auto', mt: 1 }}>
            Explore our curated departments ranging from high-potency clinical skincare to runway-grade color makeup.
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {categories.map((cat) => (
            <Grid item xs={6} sm={4} md={3} key={cat.id}>
              <Card
                component={Link}
                to={`/categories/${cat.slug}`}
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                  textDecoration: 'none',
                  display: 'block',
                  border: '1px solid #EAE3DD',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    borderColor: '#B86B60',
                    boxShadow: '0 10px 25px rgba(184, 107, 96, 0.15)',
                    '& img': { transform: 'scale(1.06)' },
                  },
                }}
              >
                <Box sx={{ width: '100%', paddingTop: '100%', position: 'relative', overflow: 'hidden' }}>
                  <Box
                    component="img"
                    src={cat.imageUrl || 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80'}
                    alt={cat.name}
                    loading="lazy"
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.4s ease',
                    }}
                  />
                </Box>
                <CardContent sx={{ textAlign: 'center', p: 2 }}>
                  <Typography variant="h6" sx={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, color: '#1C1A1A' }}>
                    {cat.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#B86B60', fontWeight: 600 }}>
                    EXPLORE PRODUCTS &rarr;
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </PageContainer>
  );
};
