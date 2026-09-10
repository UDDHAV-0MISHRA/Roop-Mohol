import React from 'react';
import { Grid, Box } from '@mui/material';
import { Product } from '../../../types/product';
import { ProductCard } from '../ProductCard/ProductCard';
import { SkeletonCard } from '../../common/Skeleton/SkeletonCard';
import { EmptyState } from '../../common/EmptyState/EmptyState';

interface ProductGridProps {
  products: Product[];
  loading?: boolean;
  skeletonCount?: number;
  emptyTitle?: string;
  emptyDescription?: string;
  onClearFilters?: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  loading = false,
  skeletonCount = 8,
  emptyTitle,
  emptyDescription,
  onClearFilters,
}) => {
  if (loading) {
    return (
      <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
        {Array.from({ length: skeletonCount }).map((_, index) => (
          <Grid item xs={6} sm={4} md={3} key={index}>
            <SkeletonCard />
          </Grid>
        ))}
      </Grid>
    );
  }

  if (!products || products.length === 0) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionText={onClearFilters ? 'Reset Filters' : undefined}
        onAction={onClearFilters}
      />
    );
  }

  return (
    <Grid container spacing={{ xs: 1.5, sm: 2, md: 3 }}>
      {products.map((product) => (
        <Grid item xs={6} sm={4} md={3} key={product.id}>
          <ProductCard product={product} />
        </Grid>
      ))}
    </Grid>
  );
};
