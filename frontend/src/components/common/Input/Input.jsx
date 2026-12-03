import React, { forwardRef } from 'react';
import { TextField, useTheme, useMediaQuery } from '@mui/material';

export const Input = forwardRef(({ size, sx, InputLabelProps, ...props }, ref) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));
  const effectiveSize = size || (isMobile ? 'small' : 'medium');

  return (
    <TextField
      inputRef={ref}
      variant="outlined"
      fullWidth
      size={effectiveSize}
      InputLabelProps={{
        shrink: true,
        ...InputLabelProps,
      }}
      {...props}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '24px',
          backgroundColor: (t) => t.palette.background.paper,
          color: (t) => t.palette.text.primary,
          fontSize: { xs: '0.8125rem', sm: '0.875rem' },
          transition: 'border-color 0.2s ease-in-out, background-color 0.3s ease',
          '&.MuiInputBase-adornedStart': {
            paddingLeft: '11px',
          },
          '&.MuiInputBase-adornedEnd': {
            paddingRight: '11px',
          },
          '& fieldset': {
            borderColor: (t) => t.palette.divider,
            borderRadius: '24px',
          },
          '&:hover fieldset': {
            borderColor: (t) => t.palette.primary.light,
          },
          '&.Mui-focused fieldset': {
            borderColor: (t) => t.palette.primary.main,
            borderWidth: 2,
          },
        },
        '& .MuiOutlinedInput-notchedOutline': {
          textAlign: 'left',
          borderRadius: '24px',
        },
        '& .MuiOutlinedInput-notchedOutline legend': {
          textAlign: 'left',
          float: 'unset',
        },
        '& .MuiInputLabel-root': {
          textAlign: 'left',
          transformOrigin: 'top left',
          color: (t) => t.palette.text.secondary,
          fontSize: { xs: '0.8125rem', sm: '0.875rem' },
          transform: 'translate(11px, 11px) scale(1)',
          '&.MuiInputLabel-shrink': {
            transform: 'translate(11px, -9px) scale(0.75)',
          },
          '&.Mui-focused': {
            color: (t) => t.palette.primary.main,
          },
        },
        '& .MuiInputBase-input': {
          color: (t) => t.palette.text.primary,
          fontSize: { xs: '0.8125rem', sm: '0.875rem' },
          textAlign: 'left',
          ...(!props.multiline && {
            padding: '11px !important',
            '&.MuiInputBase-inputAdornedStart': {
              paddingLeft: '0 !important',
            },
            '&.MuiInputBase-inputAdornedEnd': {
              paddingRight: '0 !important',
            },
          }),
          '&::placeholder': {
            textAlign: 'left',
            opacity: 0.45,
            color: (t) => t.palette.text.secondary,
          },
        },
        '& input': {
          textAlign: 'left',
        },
        '& input::placeholder': {
          textAlign: 'left',
          opacity: 0.45,
          color: (t) => t.palette.text.secondary,
        },
        '& textarea': {
          textAlign: 'left',
        },
        '& textarea::placeholder': {
          textAlign: 'left',
          opacity: 0.45,
          color: (t) => t.palette.text.secondary,
        },
        '& .MuiInputBase-multiline': {
          padding: '11px !important',
          borderRadius: '24px',
        },
        '& .MuiSelect-select': {
          fontSize: { xs: '0.8125rem', sm: '0.875rem' },
          padding: '11px !important',
          paddingRight: '32px !important',
          borderRadius: '24px',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
        },
        '& .MuiFormHelperText-root': {
          fontSize: { xs: '0.7rem', sm: '0.75rem' },
          mt: 0.5,
          px: 1,
          textAlign: 'left',
        },
        ...sx,
      }}
    />
  );
});

Input.displayName = 'Input';
