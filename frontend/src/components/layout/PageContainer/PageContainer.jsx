import React, { useState } from 'react';
import { Box } from '@mui/material';
import { Header } from '../Header/Header';
import { Footer } from '../Footer/Footer';
import { MobileBottomNav } from '../MobileBottomNav/MobileBottomNav';
import { WhatsAppButton } from '../WhatsAppButton/WhatsAppButton';
import { Modal } from '../../common/Modal/Modal';
import { Input } from '../../common/Input/Input';
import { Button } from '../../common/Button/Button';
import { useNavigate } from 'react-router-dom';

export const PageContainer = ({ children, hideFloatingWhatsApp = false }) => {
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [mobileSearchText, setMobileSearchText] = useState('');
  const navigate = useNavigate();

  const handleMobileSearch = (e) => {
    e.preventDefault();
    if (mobileSearchText.trim()) {
      setSearchModalOpen(false);
      navigate(`/products?search=${encodeURIComponent(mobileSearchText.trim())}`);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
      }}
    >
      <Header onOpenMobileSearch={() => setSearchModalOpen(true)} />
      <Box component="main" sx={{ flexGrow: 1, minWidth: 0, width: '100%' }}>
        {children}
      </Box>
      <Footer />
      {!hideFloatingWhatsApp && <WhatsAppButton />}
      <MobileBottomNav onOpenSearch={() => setSearchModalOpen(true)} />

      {/* Mobile Instant Search Dialog */}
      <Modal
        open={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        title="Search Luxury Cosmetics"
      >
        <Box component="form" onSubmit={handleMobileSearch} sx={{ mt: 1 }}>
          <Input
            autoFocus
            placeholder="Search products by shade, brand, type..."
            value={mobileSearchText}
            onChange={(e) => setMobileSearchText(e.target.value)}
            sx={{ mb: 2 }}
          />
          <Button type="submit" variant="contained" color="primary" fullWidth>
            Search Catalog
          </Button>
        </Box>
      </Modal>
    </Box>
  );
};
