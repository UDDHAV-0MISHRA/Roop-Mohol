import React, { useEffect, useState } from 'react';
import { Container, Box, Typography, Chip } from '@mui/material';
import { useParams, Link } from 'react-router-dom';
import { PageContainer } from '../../../components/layout/PageContainer/PageContainer';
import { ProductGrid } from '../../../components/product/ProductGrid/ProductGrid';
import { ErrorState } from '../../../components/common/ErrorState/ErrorState';
import { BackButton } from '../../../components/common/BackButton/BackButton';
import { categoryService } from '../services/categoryService';
import { productService } from '../../products/services/productService';

export const CategoryDetailsPage = () => {
  const { slug } = useParams();

  const [category, setCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!slug) return;
    const fetchCategoryData = async () => {
      setLoading(true);
      setError(null);
      try {
        const cat = await categoryService.getCategoryBySlug(slug);
        setCategory(cat);

        const prodRes = await productService.getProducts({
          category: slug,
          size: 24,
        });
        setProducts(prodRes.content);
      } catch (err) {
        setError(err.message || 'Failed to load category');
      } finally {
        setLoading(false);
      }
    };

    fetchCategoryData();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [slug]);

  if (error || (!loading && !category)) {
    return (
      <PageContainer>
        <Container maxWidth="xl" sx={{ py: 6 }}>
          <Box sx={{ mb: 3 }}>
            <BackButton fallbackTo="/categories" />
          </Box>
          <ErrorState
            title="Category Not Found"
            message="The requested cosmetics category could not be located."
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
          <BackButton fallbackTo="/categories" />
          <Box sx={{ display: 'flex', gap: 0.75, alignItems: 'center', flexWrap: 'wrap' }}>
            <Typography component={Link} to="/" variant="caption" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Home
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
            <Typography component={Link} to="/categories" variant="caption" sx={{ color: 'text.secondary', textDecoration: 'none', '&:hover': { color: 'primary.main' } }}>
              Categories
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.secondary' }}>/</Typography>
            <Typography variant="caption" sx={{ color: 'text.primary', fontWeight: 600 }}>
              {category?.name || 'Category'}
            </Typography>
          </Box>
        </Box>

        {/* Category Header */}
        <Box sx={{ mb: 4, textAlign: 'center' }}>
          <Typography variant="overline" sx={{ color: 'primary.main', display: 'block' }}>
            CATEGORY SPOTLIGHT
          </Typography>
          <Typography variant="h2" sx={{ color: 'text.primary', mb: 1 }}>
            {category?.name}
          </Typography>
          {category?.description && (
            <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 680, mx: 'auto', mb: 2 }}>
              {category.description}
            </Typography>
          )}

          {/* Subcategories list */}
          {category?.children && category.children.length > 0 && (
            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center', flexWrap: 'wrap', mt: 2 }}>
              {category.children.map((sub) => (
                <Chip
                  key={sub.id}
                  component={Link}
                  to={`/categories/${sub.slug}`}
                  label={sub.name}
                  clickable
                  sx={{
                    backgroundColor: (t) => t.palette.background.paper,
                    border: (t) => `1px solid ${t.palette.divider}`,
                    fontWeight: 600,
                    '&:hover': {
                      backgroundColor: (t) => t.palette.subtle || 'action.hover',
                      borderColor: 'primary.main',
                      color: 'primary.main',
                    },
                  }}
                />
              ))}
            </Box>
          )}
        </Box>

        {/* Product Grid */}
        <ProductGrid
          products={products}
          loading={loading}
          emptyTitle={`No products currently listed in ${category?.name || 'this category'}`}
          emptyDescription="Check back soon as we continuously curate new luxury cosmetics into this department."
        />
      </Container>
    </PageContainer>
  );
};
