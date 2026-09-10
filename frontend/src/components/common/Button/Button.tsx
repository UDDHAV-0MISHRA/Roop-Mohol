import React from 'react';
import { Button as MuiButton, ButtonProps as MuiButtonProps, CircularProgress } from '@mui/material';

export interface ButtonProps extends MuiButtonProps {
  loading?: boolean;
  to?: string;
  component?: any;
  target?: string;
  rel?: string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  loading = false,
  disabled,
  ...props
}) => {
  return (
    <MuiButton
      disabled={disabled || loading}
      {...props}
      sx={{
        position: 'relative',
        ...props.sx,
      }}
    >
      {loading ? (
        <CircularProgress size={22} color="inherit" sx={{ mr: 1 }} />
      ) : null}
      {children}
    </MuiButton>
  );
};
