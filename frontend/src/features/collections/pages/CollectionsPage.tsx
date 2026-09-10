import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Grid, Card } from '@mui/material';
import { Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { collectionService } from '../services/collectionService';
import { Collection } from '../../../types/collection';

export const CollectionsPage: React.FC = () => {
  const [collections, setCollections] = useState<Collection[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    collectionService
      .getCollections()
      .then(setCollections)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: 5 }}>
        <Box sx={{ mb: 5, textAlign: 'center' }}>
          <Typography variant="overline" sx={{ color: '#B86B60', fontWeight: 700, letterSpacing: '0.15em' }}>
            EDITORIAL EDITS
          </Typography>
          <Typography variant="h2" sx={{ fontSize: { xs: '2rem', sm: '2.75rem' }, color: '#1C1A1A' }}>
            Signature Curated Collections
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, mx: 'auto', mt: 1 }}>
            Thematic beauty edits crafted for weddings, festive galas, and effortless everyday radiance.
          </Typography>
        </Box>

        <Grid container spacing={4}>
          {collections.map((col) => (
            <Grid item xs={12} md={6} key={col.id}>
              <Card
                component={Link}
                to={`/collections/${col.slug}`}
                sx={{
                  position: 'relative',
                  height: 380,
                  borderRadius: 4,
                  overflow: 'hidden',
                  textDecoration: 'none',
                  display: 'block',
                  border: '1px solid #EAE3DD',
                  '&:hover img': {
                    transform: 'scale(1.05)',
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
                    background: 'linear-gradient(to top, rgba(28,26,26,0.9) 0%, rgba(28,26,26,0.3) 50%, transparent 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    p: { xs: 3, sm: 4 },
                    color: '#FFFFFF',
                  }}
                >
                  <Typography variant="h4" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, mb: 1 }}>
                    {col.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#E8ABA3', mb: 2, maxWidth: 480 }}>
                    {col.description}
                  </Typography>
                  <Typography variant="subtitle2" sx={{ color: '#D4AF37', fontWeight: 700, letterSpacing: '0.06em' }}>
                    EXPLORE EDIT ({col.productCount || 0} PRODUCTS) &rarr;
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
