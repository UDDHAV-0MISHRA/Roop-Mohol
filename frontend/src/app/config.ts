export const APP_CONFIG = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  WHATSAPP_NUMBER: import.meta.env.VITE_WHATSAPP_NUMBER || '919876543210',
  IMAGE_BASE_URL: import.meta.env.VITE_IMAGE_BASE_URL || '',
  STORE_NAME: 'ROOPMOHOL',
  STORE_TAGLINE: 'Luxury Cosmetics & Regal Beauty',
  CURRENCY: '₹',
};

export const formatPrice = (amount: number | null | undefined): string => {
  if (amount == null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
