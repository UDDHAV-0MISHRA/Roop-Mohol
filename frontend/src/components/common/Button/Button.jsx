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
  ...props
}) => {
  const tooltipText = tooltip || title || (typeof children === 'string' ? children : '');

  const buttonElement = (
    <MuiButton
      disabled={disabled || loading}
      startIcon={startIcon}
      {...props}
      sx={{
        position: 'relative',
        borderRadius: '24px',
        textTransform: 'none',
        fontWeight: 600,
        ...(startIcon && {
          minWidth: { xs: 40, sm: 'auto' },
          px: { xs: 1.25, sm: 2.25 },
          '& .MuiButton-startIcon': {
            mr: { xs: 0, sm: 1 },
            ml: { xs: 0, sm: -0.5 },
          },
        }),
        ...props.sx,
      }}
    >
      {loading ? (
        <CircularProgress size={20} color="inherit" sx={{ mr: startIcon ? 0 : 1 }} />
      ) : null}
      {startIcon ? (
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

