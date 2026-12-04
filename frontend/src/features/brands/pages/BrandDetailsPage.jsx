import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Avatar } from '@mui/material';
import { useParams, Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { ProductGrid } from '../../../components/product/ProductGrid/ProductGrid';
import { ErrorState } from '../../../components/common/ErrorState/ErrorState';
import { BackButton } from '../../../components/common/BackButton/BackButton';
import { brandService } from '../services/brandService';
import { productService } from '../../products/services/productService';

export const BrandDetailsPage = () => {
  const { slug } = useParams();

  const [brand, setBrand] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;
    const fetchBrandData = async () => {
      setLoading(true);
      setError(null);
      try {
        const b = await brandService.getBrandBySlug(slug);
        setBrand(b);

        const prodRes = await productService.getProducts({
          brand: slug,
          size: 24,
        });
        setProducts(prodRes.content);
      } catch (err) {
        setError(err.message || 'Failed to load brand');
      } finally {
        setLoading(false);
      }
    };

    fetchBrandData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (error || (!loading && !brand)) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ py: 6 }}>
          <Box sx={{ mb: 3 }}>
            <BackButton fallbackTo="/brands" />
          </Box>
          <ErrorState
            title="Brand Not Found"
            message="The requested brand could not be found."
          />
        </Container>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Container maxWidth="xl" sx={{ py: { xs: 2.5, md: 4 } }}>
        {/* Back Button & Breadcrumb */}
        <Box sx={{ display: 'flex', gap: 1.5, mb: 3, alignItems: 'center', flexWrap: 'wrap' }}>
          <BackButton fallbackTo="/brands" />
          <Box sx={{ display: 'flex', gap: 0.75, alignItems: 'center', flexWrap: 'wrap' }}>
            <Typography component={Link} to="/" variant="caption" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Home
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
            <Typography component={Link} to="/brands" variant="caption" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Brands
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
            <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 600 }}>
              {brand?.name}
            </Typography>
          </Box>
        </Box>

        {/* Brand Header */}
        <Box sx={{ mb: 5, display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <Avatar
            src={brand?.logoUrl}
            alt={brand?.name}
            sx={{
              width: 90,
              height: 90,
              mb: 2,
              border: (t) => `2px solid ${t.palette.divider}`,
              backgroundColor: (t) => t.palette.subtle || t.palette.background.paper,
            }}
          />
          <Typography variant="h2" sx={{ color: 'text.primary', mb: 1 }}>
            {brand?.name}
          </Typography>
          {brand?.description && (
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 640, mb: 1.5 }}>
              {brand.description}
            </Typography>
          )}
          {brand?.website && (
            <Typography
              component="a"
              href={brand.website}
              target="_blank"
              rel="noopener noreferrer"
              variant="caption"
              sx={{ color: 'primary.main', fontWeight: 600, textDecoration: 'underline' }}
            >
              Official Brand Website &rarr;
            </Typography>
          )}
        </Box>

        {/* Brand Products */}
        <ProductGrid
          products={products}
          loading={loading}
          emptyTitle={`No products found for ${brand?.name}`}
          emptyDescription="We are restocking catalog items from this brand soon."
        />
      </Container>
    </PageContainer>
  );
};
