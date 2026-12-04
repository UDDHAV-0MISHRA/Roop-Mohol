import React, { useEffect, useState } from 'react';
import { Container, Box, Typography } from '@mui/material';
import { useParams, Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { ProductGrid } from '../../../components/product/ProductGrid/ProductGrid';
import { ErrorState } from '../../../components/common/ErrorState/ErrorState';
import { BackButton } from '../../../components/common/BackButton/BackButton';
import { collectionService } from '../services/collectionService';

export const CollectionDetailsPage = () => {
  const { slug } = useParams();

  const [collection, setCollection] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;
    const fetchCol = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await collectionService.getCollectionBySlug(slug);
        setCollection(data);
      } catch (err) {
        setError(err.message || 'Collection not found');
      } finally {
        setLoading(false);
      }
    };

    fetchCol();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (error || (!loading && !collection)) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ py: 6 }}>
          <Box sx={{ mb: 3 }}>
            <BackButton fallbackTo="/collections" />
          </Box>
          <ErrorState
            title="Collection Not Found"
            message="The requested beauty edit could not be found."
          />
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      {/* Editorial Banner Header */}
      {collection?.bannerImageUrl && (
        <Box
          sx={{
            position: 'relative',
            minHeight: { xs: 200, sm: 260, md: 360 },
            py: { xs: 4, md: 6 },
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#1C1A1A',
            overflow: 'hidden',
          }}
        >
          <Box
            component="img"
            src={collection.bannerImageUrl}
            alt={collection.name}
            sx={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              opacity: 0.55,
            }}
          />
          <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 2 }}>
            <Typography variant="overline" sx={{ color: '#E8ABA3', display: 'block' }}>
              SIGNATURE EDIT
            </Typography>
            <Typography variant="h2" sx={{ color: '#FFFFFF', mb: 1 }}>
              {collection.name}
            </Typography>
            <Typography variant="body1" sx={{ color: '#E0D7D0', maxWidth: 640 }}>
              {collection.description}
            </Typography>
          </Container>
        </Box>
      )}

      <Container maxWidth="xl" sx={{ py: { xs: 2.5, md: 4 } }}>
        {/* Back Button & Breadcrumb */}
        <Box sx={{ display: 'flex', gap: 1.5, mb: 3, alignItems: 'center', flexWrap: 'wrap' }}>
          <BackButton fallbackTo="/collections" />
          <Box sx={{ display: 'flex', gap: 0.75, alignItems: 'center', flexWrap: 'wrap' }}>
            <Typography component={Link} to="/" variant="caption" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Home
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
            <Typography component={Link} to="/collections" variant="caption" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Collections
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
            <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 600 }}>
              {collection?.name}
            </Typography>
          </Box>
        </Box>

        {/* Collection Products */}
        <ProductGrid
          products={collection?.products || []}
          loading={loading}
          emptyTitle={`No products currently linked to ${collection?.name}`}
          emptyDescription="We are refreshing the formulations in this signature collection."
        />
      </Container>
    </PageContainer>
  );
};
