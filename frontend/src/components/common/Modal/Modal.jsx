import React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';

export const Modal = ({
  open,
  onClose,
  title,
  children,
  actions,
  maxWidth = 'sm',
  fullWidth = true,
}) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      PaperProps={{
        sx: {
          borderRadius: { xs: 2.5, sm: 3 },
          m: { xs: 1.5, sm: 3 },
          width: { xs: 'calc(100% - 24px)', sm: '100%' },
          maxHeight: { xs: 'calc(100% - 32px)', sm: 'calc(100% - 64px)' },
          backgroundColor: (theme) => theme.palette.background.paper,
          backgroundImage: 'none',
          border: (theme) => `1px solid ${theme.palette.divider}`,
          boxShadow: (theme) =>
            theme.palette.mode === 'dark'
              ? '0 10px 40px rgba(0,0,0,0.6)'
              : '0 10px 40px rgba(0,0,0,0.12)',
        },
      }}
    >
      {title && (
        <DialogTitle
          sx={{
            m: 0,
            px: { xs: 2.5, sm: 3 },
            pt: { xs: 2.25, sm: 2.5 },
            pb: { xs: 1.75, sm: 2 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
          }}
        >
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 700,
              fontSize: { xs: '1.25rem', sm: '1.45rem' },
              lineHeight: 1.2,
            }}
          >
            {title}
          </Typography>
          <IconButton
            aria-label="close"
            onClick={onClose}
            size="small"
            sx={{
              color: (theme) => theme.palette.text.secondary,
              p: 0.5,
              '&:hover': {
                color: (theme) => theme.palette.text.primary,
                backgroundColor: (theme) =>
                  theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
              },
            }}
          >
            <CloseIcon fontSize="small" />
          </IconButton>
        </DialogTitle>
      )}
      <DialogContent
        sx={{
          px: { xs: 2.5, sm: 3 },
          pt: { xs: '20px !important', sm: '24px !important' },
          pb: { xs: '20px !important', sm: '24px !important' },
          '&.MuiDialogContent-root': {
            pt: { xs: '20px !important', sm: '24px !important' },
            pb: { xs: '20px !important', sm: '24px !important' },
          },
          '&:first-of-type': {
            pt: { xs: '20px !important', sm: '24px !important' },
          },
          overflowY: 'auto',
        }}
      >
        {children}
      </DialogContent>
      {actions && (
        <DialogActions
          sx={{
            px: { xs: 2, sm: 3 },
            py: { xs: 1.25, sm: 1.75 },
            borderTop: (theme) => `1px solid ${theme.palette.divider}`,
            gap: { xs: 1, sm: 1.5 },
          }}
        >
          {actions}
        </DialogActions>
      )}
    </Dialog>
  );
};
