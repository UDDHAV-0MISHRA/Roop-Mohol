import React from 'react';
import { Fab, Tooltip } from '@mui/material';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import { APP_CONFIG, formatPrice } from '../../../app/config';

export const buildWhatsAppUrl = (message) => {
  let number = (APP_CONFIG.WHATSAPP_NUMBER || '918617456310').replace(/\D/g, '');
  if (number.length === 10) {
    number = `91${number}`;
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
};

export const getProductWhatsAppUrl = (
  productOrName,
  priceOrUrl,
  productUrl,
  extra = {}
) => {
  let name = '';
  let price = 0;
  let url = '';
  let sku = '';
  let brand = '';
  let category = '';
  let image = '';
  let variantText = '';

  if (typeof productOrName === 'object' && productOrName !== null) {
    const product = productOrName;
    name = product.name || 'Product';
    price = extra.price ?? product.price ?? 0;
    url = priceOrUrl || (typeof window !== 'undefined' ? `${window.location.origin}/products/${product.slug}` : '');
    sku = product.sku || '';
    brand = product.brandName || '';
    category = product.categoryName || '';
    image = product.primaryImageUrl || '';
    if (extra.variant) {
      variantText = typeof extra.variant === 'string'
        ? extra.variant
        : `${extra.variant.variantName}: ${extra.variant.variantValue}`;
    }
  } else {
    name = productOrName || 'Product';
    price = typeof priceOrUrl === 'number' ? priceOrUrl : 0;
    url = productUrl || (typeof priceOrUrl === 'string' ? priceOrUrl : '');
    sku = extra.sku || '';
    brand = extra.brand || '';
    category = extra.category || '';
    image = extra.image || '';
    variantText = extra.variantText || '';
  }

  // Beautiful Card-Type Welcome & Product WhatsApp Template
  const cardTemplate = [
    `👋 *WELCOME TO ROOP MOHOL (রূপ মহল)!*`,
    `_Trendy Imitation Jewellery 💍 | Branded Cosmetics 💅 | Gift Items 🎁_`,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    ``,
    `┏━━━━━━━ 📦 *PRODUCT VIEWED / ORDER* ━━━━━━━┓`,
    `┃`,
    `┃ 🏷️ *Product:* ${name}`,
    price ? `┃ 💰 *Price:* ${formatPrice(price)}` : '',
    sku ? `┃ 🆔 *SKU / Code:* ${sku}` : '',
    brand ? `┃ 🏢 *Brand:* ${brand}` : '',
    category ? `┃ 📂 *Category:* ${category}` : '',
    variantText ? `┃ 🎨 *Option / Shade:* ${variantText}` : '',
    `┃`,
    url ? `┃ 🔗 *Product Link:*\n┃ ${url}` : '',
    image ? `┃\n┃ 🖼️ *Photo Preview:*\n┃ ${image}` : '',
    `┃`,
    `┗━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━┛`,
    ``,
    `💬 *Customer Message:*`,
    `"Hello Roop Mohol! I am checking this product on your website and would like to order / know availability & payment options."`,
    ``,
    `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
    `📍 *Store Location:* Village – Chakaltore, District – Purulia, PIN – 723201`,
    `📞 *Store Helpline / WhatsApp:* ${APP_CONFIG.CONTACT_PHONE || '8617456310'}`,
  ].filter((line) => line !== '').join('\n');

  return buildWhatsAppUrl(cardTemplate);
};

export const WhatsAppButton = () => {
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
