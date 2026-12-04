export const APP_CONFIG = {
  API_BASE_URL: import.meta.env.VITE_API_BASE_URL || '/api/v1',
  WHATSAPP_NUMBER: import.meta.env.VITE_WHATSAPP_NUMBER || '918617456310',
  IMAGE_BASE_URL: import.meta.env.VITE_IMAGE_BASE_URL || '',
<<<<<<< Updated upstream
  STORE_NAME: 'ROOPMOHOL',
  STORE_TAGLINE: 'Trendy Imitation Jewellery, Branded Cosmetics & Gift Items',
  CONTACT_PHONE: '8617456310',
  CONTACT_PHONE_DISPLAY: '+91 8617456310',
  ADDRESS: 'Village – Chakaltore, District – Purulia, PIN – 723201',
  ABOUT_US: 'Trendy Imitation Jewellery 💍, all types of Branded Cosmetics 💅, and all types of Gift Items 🎁 are available here.',
  PORTFOLIO: 'We work with trendy Imitation Jewellery, Branded Cosmetics, and all types of Gift Items.',
=======
  STORE_NAME: 'ROOPMOHAL',
  STORE_TAGLINE: 'Cosmetics & Beauty',
>>>>>>> Stashed changes
  CURRENCY: '₹',
};

export const formatPrice = (amount) => {
  if (amount == null) return '₹0';
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};
