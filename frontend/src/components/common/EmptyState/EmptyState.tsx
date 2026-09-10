import React from 'react';
import { Box, Typography } from '@mui/material';
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined';
import { Button } from '../Button/Button';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  actionText?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No products found',
  description = 'Try adjusting your search criteria or filter selections to discover our cosmetics collection.',
  actionText,
  onAction,
  icon,
}) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        py: 8,
        px: 2,
        textAlign: 'center',
      }}
    >
      <Box
        sx={{
          width: 72,
          height: 72,
          borderRadius: '50%',
          backgroundColor: '#FDF2F0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#B86B60',
          mb: 2,
        }}
      >
        {icon || <SpaOutlinedIcon sx={{ fontSize: 36 }} />}
      </Box>
      <Typography
        variant="h5"
        sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 600, mb: 1 }}
      >
        {title}
      </Typography>
      <Typography
        variant="body2"
        color="text.secondary"
        sx={{ maxWidth: 420, mb: 3 }}
      >
        {description}
      </Typography>
      {actionText && onAction && (
        <Button variant="contained" color="primary" onClick={onAction}>
          {actionText}
        </Button>
      )}
    </Box>
  );
};
