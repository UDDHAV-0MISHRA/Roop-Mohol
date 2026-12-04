import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { ProductCard } from '../ProductCard/ProductCard';
import { SkeletonCard } from '../../common/Skeleton/SkeletonCard';
import { EmptyState } from '../../common/EmptyState/EmptyState';

export const ProductGrid = ({
  products,
  loading = false,
  skeletonCount = 8,
  emptyTitle,
  emptyDescription,
  onClearFilters,
}) => {
  const [hoveredProductId, setHoveredProductId] = useState(null);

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
          <ProductCard
            product={product}
            isBlurred={hoveredProductId !== null && hoveredProductId !== product.id}
            onHoverChange={(isHovered) =>
              setHoveredProductId(isHovered ? product.id : null)
            }
          />
        </Grid>
      ))}
    </Grid>
  );
};
