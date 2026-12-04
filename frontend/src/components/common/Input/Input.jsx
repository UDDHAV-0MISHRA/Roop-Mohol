import React, { forwardRef } from 'react';
import { TextField } from '@mui/material';

export const Input = forwardRef(({ size = 'small', sx, ...props }, ref) => {
  return (
    <TextField
      inputRef={ref}
      variant="outlined"
      fullWidth
      size={size}
      {...props}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '20px',
          backgroundColor: (t) => t.palette.background.paper,
          color: (t) => t.palette.text.primary,
          fontSize: { xs: '0.8rem', sm: '0.825rem' },
          boxSizing: 'border-box',
          transition: 'border-color 0.2s ease-in-out, background-color 0.3s ease',
          ...(!props.multiline && {
            height: 36,
            minHeight: 36,
          }),
          '&.MuiInputBase-adornedStart': {
            paddingLeft: '12px',
          },
          '&.MuiInputBase-adornedEnd': {
            paddingRight: '12px',
          },
          '& fieldset': {
            borderColor: (t) => t.palette.divider,
            borderRadius: '20px',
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
          borderRadius: '20px',
        },
        '& .MuiOutlinedInput-notchedOutline legend': {
          textAlign: 'left',
          float: 'unset',
        },
        '& .MuiInputLabel-root': {
          textAlign: 'left',
          transformOrigin: 'top left',
          color: (t) => t.palette.text.secondary,
          fontSize: { xs: '0.8rem', sm: '0.825rem' },
          transform: 'translate(12px, 8px) scale(1)',
          '&.MuiInputLabel-shrink': {
            transform: 'translate(12px, -9px) scale(0.75)',
          },
          '&.Mui-focused': {
            color: (t) => t.palette.primary.main,
          },
        },
        '& .MuiInputBase-input': {
          color: (t) => t.palette.text.primary,
          fontSize: { xs: '0.8rem', sm: '0.825rem' },
          textAlign: 'left',
          ...(!props.multiline && {
            padding: '0 12px !important',
            height: '100%',
            boxSizing: 'border-box',
            '&.MuiInputBase-inputAdornedStart': {
              paddingLeft: '4px !important',
            },
            '&.MuiInputBase-inputAdornedEnd': {
              paddingRight: '4px !important',
            },
          }),
          '&::placeholder': {
            textAlign: 'left',
            opacity: 0.7,
          },
        },
        '& input': {
          textAlign: 'left',
        },
        '& input::placeholder': {
          textAlign: 'left',
          opacity: 0.7,
        },
        '& textarea': {
          textAlign: 'left',
        },
        '& textarea::placeholder': {
          textAlign: 'left',
          opacity: 0.7,
        },
        '& .MuiInputBase-multiline': {
          padding: '10px 12px !important',
          borderRadius: '20px',
        },
        '& .MuiSelect-select': {
          fontSize: { xs: '0.8rem', sm: '0.825rem' },
          padding: '0 32px 0 12px !important',
          height: '36px !important',
          borderRadius: '20px',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
        },
        '& .MuiFormHelperText-root': {
          fontSize: { xs: '0.7rem', sm: '0.72rem' },
          mt: 0.4,
          px: 1.5,
          textAlign: 'left',
        },
        ...sx,
      }}
    />
  );
});

Input.displayName = 'Input';
