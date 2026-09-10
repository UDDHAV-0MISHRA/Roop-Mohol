import React from 'react';
import { Fab, Tooltip } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { APP_CONFIG, formatPrice } from '../../../app/config';

export const buildWhatsAppUrl = (message: string): string => {
  const number = APP_CONFIG.WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

export const getProductWhatsAppUrl = (
  productName: string,
  price: number,
  productUrl: string
): string => {
  const msg = `Hello ROOPMOHOL,\n\nI am interested in ordering:\nProduct: ${productName}\nPrice: ${formatPrice(price)}\nURL: ${productUrl}\n\nPlease let me know availability and delivery options!`;
  return buildWhatsAppUrl(msg);
};

export const WhatsAppButton: React.FC = () => {
  const defaultMessage = 'Hello ROOPMOHOL, I have an enquiry about your luxury beauty products.';
  const url = buildWhatsAppUrl(defaultMessage);

  return (
    <Tooltip title="Chat with Beauty Consultant on WhatsApp" placement="left" arrow>
      <Fab
        color="success"
        aria-label="WhatsApp"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="pulse-whatsapp"
        sx={{
          position: 'fixed',
          bottom: { xs: 76, md: 32 }, // Above mobile bottom nav on mobile
          right: { xs: 16, md: 32 },
          backgroundColor: '#25D366',
          color: '#FFFFFF',
          zIndex: 1000,
          '&:hover': {
            backgroundColor: '#1EBE5D',
          },
        }}
      >
        <WhatsAppIcon sx={{ fontSize: 32 }} />
      </Fab>
    </Tooltip>
  );
};
