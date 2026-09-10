import React, { forwardRef } from 'react';
import { TextField, TextFieldProps } from '@mui/material';

export type InputProps = TextFieldProps;

export const Input = forwardRef<HTMLDivElement, InputProps>((props, ref) => {
  return (
    <TextField
      inputRef={ref}
      variant="outlined"
      fullWidth
      {...props}
      sx={{
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
          backgroundColor: '#FFFFFF',
          transition: 'border-color 0.2s ease-in-out',
          '&.Mui-focused fieldset': {
            borderColor: '#B86B60',
            borderWidth: 2,
          },
        },
        '& .MuiInputLabel-root.Mui-focused': {
          color: '#B86B60',
        },
        ...props.sx,
      }}
    />
  );
});

Input.displayName = 'Input';
