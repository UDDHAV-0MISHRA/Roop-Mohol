import React from 'react';
import { Drawer, Box, Typography, IconButton } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export const BottomSheet: React.FC<BottomSheetProps> = ({
  open,
  onClose,
  title,
  children,
}) => {
  return (
    <Drawer
      anchor="bottom"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          maxHeight: '85vh',
          p: { xs: 2, sm: 3 },
          pb: 'calc(env(safe-area-inset-bottom, 16px) + 16px)',
        },
      }}
    >
      {/* Drag handle pill */}
      <Box
        sx={{
          width: 40,
          height: 4,
          backgroundColor: '#D1C7BD',
          borderRadius: 2,
          mx: 'auto',
          mb: 2,
        }}
      />

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        {title && (
          <Typography variant="h6" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>
            {title}
          </Typography>
        )}
        <IconButton onClick={onClose} size="small" sx={{ ml: 'auto' }}>
          <CloseIcon />
        </IconButton>
      </Box>

      <Box sx={{ overflowY: 'auto' }}>{children}</Box>
    </Drawer>
  );
};
