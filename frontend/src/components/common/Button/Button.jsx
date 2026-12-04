import React from 'react';
import { Button as MuiButton, CircularProgress, Tooltip, Box } from '@mui/material';

export const Button = ({
  children,
  loading = false,
  disabled,
  title,
  tooltip,
  startIcon,
  hideTextOnMobile,
  size,
  ...props
}) => {
  const tooltipText = tooltip || title || (typeof children === 'string' ? children : '');

  const buttonElement = (
    <MuiButton
      disabled={disabled || loading}
      startIcon={startIcon}
      size={size}
      {...props}
      sx={{
        position: 'relative',
        borderRadius: '20px',
        textTransform: 'none',
        fontWeight: 600,
        height: 36,
        minHeight: 36,
        minWidth: 36,
        boxSizing: 'border-box',
        px: { xs: 1.75, sm: 2.25 },
        fontSize: { xs: '0.78rem', sm: '0.8125rem' },
        ...(startIcon && {
          minWidth: 36,
          px: { xs: 1.25, sm: 2 },
          '& .MuiButton-startIcon': {
            mr: { xs: hideTextOnMobile ? 0 : 0.75, sm: 0.85 },
            ml: { xs: 0, sm: -0.25 },
          },
        }),
        ...props.sx,
      }}
    >
      {loading ? (
        <CircularProgress size={16} color="inherit" sx={{ mr: startIcon ? 0 : 1 }} />
      ) : null}
      {startIcon && hideTextOnMobile ? (
        <Box
          component="span"
          sx={{
            display: { xs: 'none', sm: 'inline' },
          }}
        >
          {children}
        </Box>
      ) : (
        children
      )}
    </MuiButton>
  );

  if (tooltipText) {
    return (
      <Tooltip title={tooltipText} arrow enterDelay={200}>
        {buttonElement}
      </Tooltip>
    );
  }

  return buttonElement;
};
