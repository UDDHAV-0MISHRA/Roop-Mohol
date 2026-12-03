import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  Box,
  Typography,
  IconButton,
  Button,
  Avatar,
  TextField,
  Alert,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import VerifiedIcon from '@mui/icons-material/Verified';
import PhoneCallbackIcon from '@mui/icons-material/PhoneCallback';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { formatPrice } from '../../../app/config';
import { enquiryService } from '../../../features/enquiries/services/enquiryService';

/**
 * WhatsAppWelcomeModal provides an interactive, official WhatsApp-themed welcome experience.
 * When a visitor clicks on WhatsApp for any product, Roop Mohol (+91 8617456310) greets them
 * with a welcome message displaying the exact product they were browsing.
 */
export const WhatsAppWelcomeModal = ({
  open,
  onClose,
  product,
  whatsAppUrl,
}) => {
  const [customerPhone, setCustomerPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [callbackSent, setCallbackSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!product) return null;

  const handleOpenWhatsApp = () => {
    if (whatsAppUrl) {
      window.open(whatsAppUrl, '_blank', 'noopener,noreferrer');
    }
    onClose();
  };

  const handleRequestCallback = async (e) => {
    e.preventDefault();
    if (!customerPhone || customerPhone.trim().length < 8) {
      setErrorMsg('Please enter a valid 10-digit WhatsApp / phone number');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');

    try {
      await enquiryService.submitEnquiry({
        customerName: 'Website Visitor',
        phone: customerPhone.trim(),
        message: `Customer viewed product: ${product.name} (Price: ${formatPrice(product.price)}, SKU: ${product.sku || 'N/A'}) and requested a WhatsApp callback.`,
        productId: product.id,
      });
      setCallbackSent(true);
      setTimeout(() => {
        setCallbackSent(false);
        setCustomerPhone('');
        onClose();
      }, 3500);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to submit. Please click Continue to WhatsApp instead.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: 3.5,
          overflow: 'hidden',
          boxShadow: '0 20px 40px rgba(0,0,0,0.25)',
        },
      }}
    >
      {/* WhatsApp Official Header */}
      <Box
        sx={{
          backgroundColor: '#075E54',
          color: '#FFFFFF',
          px: 2.5,
          py: 1.75,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Avatar
            sx={{
              bgcolor: '#128C7E',
              color: '#FFFFFF',
              fontWeight: 700,
              width: 42,
              height: 42,
              fontSize: '1rem',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}
          >
            RM
          </Avatar>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.2 }}>
                ROOP MOHOL
              </Typography>
              <VerifiedIcon sx={{ fontSize: 16, color: '#25D366' }} />
            </Box>
            <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.85)', display: 'block', fontSize: '0.72rem' }}>
              +91 8617456310 • Online (Replies Instantly)
            </Typography>
          </Box>
        </Box>

        <IconButton
          onClick={onClose}
          size="small"
          sx={{ color: '#FFFFFF', '&:hover': { backgroundColor: 'rgba(255,255,255,0.15)' } }}
        >
          <CloseIcon fontSize="small" />
        </IconButton>
      </Box>

      {/* WhatsApp Chat Body */}
      <DialogContent sx={{ p: 2.5, backgroundColor: '#ECE5DD' }}>
        {/* Date Stamp Badge */}
        <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
          <Box
            sx={{
              backgroundColor: 'rgba(255, 255, 255, 0.85)',
              px: 1.75,
              py: 0.35,
              borderRadius: 2,
              boxShadow: '0 1px 2px rgba(0,0,0,0.08)',
            }}
          >
            <Typography variant="caption" sx={{ color: '#54656F', fontWeight: 600, fontSize: '0.7rem' }}>
              TODAY • ROOP MOHOL WELCOME CHAT
            </Typography>
          </Box>
        </Box>

        {/* Incoming Welcome Message Bubble from Roop Mohol */}
        <Box
          sx={{
            backgroundColor: '#FFFFFF',
            borderRadius: '12px 12px 12px 2px',
            p: 2,
            boxShadow: '0 1px 3px rgba(0,0,0,0.12)',
            position: 'relative',
            mb: 2.5,
          }}
        >
          <Typography variant="caption" sx={{ color: '#128C7E', fontWeight: 700, display: 'block', mb: 0.5 }}>
            ROOP MOHOL Official Store
          </Typography>

          <Typography variant="body2" sx={{ color: '#111B21', mb: 1.5, lineHeight: 1.5 }}>
            👋 <strong>Welcome to ROOP MOHOL!</strong> We are delighted to have you here. You were checking out this product:
          </Typography>

          {/* Embedded Product Card Preview */}
          <Box
            sx={{
              display: 'flex',
              gap: 1.5,
              backgroundColor: '#F7F5F2',
              borderRadius: 2,
              p: 1.25,
              border: '1px solid #EAE3DD',
              mb: 1.5,
            }}
          >
            {product.primaryImageUrl && (
              <Box
                component="img"
                src={product.primaryImageUrl}
                alt={product.name}
                sx={{
                  width: 60,
                  height: 60,
                  borderRadius: 1.5,
                  objectFit: 'cover',
                  backgroundColor: '#FFFFFF',
                  flexShrink: 0,
                }}
              />
            )}
            <Box sx={{ flexGrow: 1, minWidth: 0 }}>
              <Typography
                variant="subtitle2"
                sx={{
                  fontWeight: 700,
                  fontSize: '0.85rem',
                  color: '#1C1A1A',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                }}
              >
                {product.name}
              </Typography>
              <Typography variant="body2" sx={{ color: '#B86B60', fontWeight: 700 }}>
                {formatPrice(product.price)}
              </Typography>
              {product.sku && (
                <Typography variant="caption" sx={{ color: '#8A807A', display: 'block' }}>
                  SKU: {product.sku}
                </Typography>
              )}
            </Box>
          </Box>

          <Typography variant="body2" sx={{ color: '#41525D', fontSize: '0.825rem' }}>
            Click below to chat directly with us on WhatsApp for stock availability, special offers, and easy ordering!
          </Typography>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 0.5 }}>
            <Typography variant="caption" sx={{ color: '#667781', fontSize: '0.65rem' }}>
              Just now ✓✓
            </Typography>
          </Box>
        </Box>

        {/* Primary Action: Direct WhatsApp Chat */}
        <Button
          fullWidth
          variant="contained"
          size="large"
          onClick={handleOpenWhatsApp}
          startIcon={<WhatsAppIcon sx={{ fontSize: 24 }} />}
          sx={{
            backgroundColor: '#25D366',
            color: '#FFFFFF',
            py: 1.25,
            fontWeight: 700,
            fontSize: '0.95rem',
            borderRadius: 2.5,
            boxShadow: '0 4px 12px rgba(37, 211, 102, 0.4)',
            textTransform: 'none',
            mb: 2,
            '&:hover': {
              backgroundColor: '#1EBE5D',
              boxShadow: '0 6px 16px rgba(37, 211, 102, 0.55)',
            },
          }}
        >
          Chat on WhatsApp (8617456310)
        </Button>

        {/* Alternative: Callback Request */}
        <Box
          sx={{
            backgroundColor: '#FFFFFF',
            borderRadius: 2.5,
            p: 1.75,
            border: '1px solid #EAE3DD',
          }}
        >
          {callbackSent ? (
            <Alert
              icon={<CheckCircleOutlineIcon fontSize="inherit" />}
              severity="success"
              sx={{ py: 0.5 }}
            >
              Thank you! Our team will send a WhatsApp message to your number shortly.
            </Alert>
          ) : (
            <Box component="form" onSubmit={handleRequestCallback}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: '#54656F', display: 'block', mb: 1 }}>
                Prefer we message / call you? Enter your WhatsApp number:
              </Typography>
              {errorMsg && (
                <Alert severity="error" sx={{ py: 0, mb: 1, fontSize: '0.75rem' }}>
                  {errorMsg}
                </Alert>
              )}
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="e.g. 9830012345"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  sx={{
                    '& .MuiOutlinedInput-root': {
                      borderRadius: 2,
                      fontSize: '0.85rem',
                      backgroundColor: '#FAF7F5',
                    },
                  }}
                />
                <Button
                  type="submit"
                  variant="outlined"
                  size="small"
                  disabled={submitting}
                  startIcon={<PhoneCallbackIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    borderColor: '#B86B60',
                    color: '#B86B60',
                    fontWeight: 600,
                    textTransform: 'none',
                    borderRadius: 2,
                    whiteSpace: 'nowrap',
                    px: 1.5,
                    '&:hover': {
                      backgroundColor: '#B86B60',
                      color: '#FFFFFF',
                      borderColor: '#B86B60',
                    },
                  }}
                >
                  Send
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      </DialogContent>
    </Dialog>
  );
};
