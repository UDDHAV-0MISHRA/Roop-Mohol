import React from 'react';
import { Card, CardContent, Skeleton, Box } from '@mui/material';

export const SkeletonCard: React.FC = () => {
  return (
    <Card sx={{ height: '100%', borderRadius: 3, overflow: 'hidden' }}>
      <Skeleton variant="rectangular" height={260} animation="wave" />
      <CardContent sx={{ p: 2 }}>
        <Skeleton variant="text" width="40%" height={18} sx={{ mb: 1 }} />
        <Skeleton variant="text" width="90%" height={24} sx={{ mb: 1 }} />
        <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', mt: 1 }}>
          <Skeleton variant="text" width="35%" height={26} />
          <Skeleton variant="text" width="25%" height={20} />
        </Box>
      </CardContent>
    </Card>
  );
};
