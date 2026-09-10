import React, { useState } from 'react';
import { Box, Drawer, Paper } from '@mui/material';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { authStorage } from '../../services/storage/authStorage';

export const AdminLayout: React.FC = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const location = useLocation();

  // Authentication Guard: Check if token exists
  if (!authStorage.isAuthenticated()) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  const getPageTitle = () => {
    const path = location.pathname;
    if (path.includes('/admin/dashboard')) return 'Executive Dashboard';
    if (path.includes('/admin/products/create')) return 'Create Luxury Product';
    if (path.includes('/admin/products/edit')) return 'Edit Product Details';
    if (path.includes('/admin/products')) return 'Product Inventory';
    if (path.includes('/admin/categories')) return 'Category Management';
    if (path.includes('/admin/brands')) return 'Brand Management';
    if (path.includes('/admin/collections')) return 'Collection Management';
    if (path.includes('/admin/banners')) return 'Homepage Banners';
    if (path.includes('/admin/enquiries')) return 'Customer Inquiries & Concierge';
    return 'Admin Management';
  };

  const SIDEBAR_WIDTH = 260;

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        backgroundColor: (theme) => theme.palette.background.default,
        transition: 'background-color 0.3s ease',
      }}
    >
      {/* Desktop Fixed Sidebar */}
      <Box
        component="nav"
        sx={{
          width: { md: SIDEBAR_WIDTH },
          flexShrink: { md: 0 },
          display: { xs: 'none', md: 'block' },
        }}
      >
        <Paper
          elevation={0}
          sx={{
            width: SIDEBAR_WIDTH,
            position: 'fixed',
            top: 0,
            bottom: 0,
            borderRight: (theme) => `1px solid ${theme.palette.divider}`,
            backgroundColor: (theme) => theme.palette.background.paper,
            zIndex: (theme) => theme.zIndex.drawer,
            transition: 'background-color 0.3s ease, border-color 0.3s ease',
          }}
        >
          <AdminSidebar />
        </Paper>
      </Box>

      {/* Mobile Drawer Sidebar */}
      <Drawer
        variant="temporary"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: SIDEBAR_WIDTH,
            backgroundColor: (theme) => theme.palette.background.paper,
            borderRight: (theme) => `1px solid ${theme.palette.divider}`,
          },
        }}
      >
        <AdminSidebar onItemClick={() => setMobileDrawerOpen(false)} />
      </Drawer>

      {/* Main Content Area */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <AdminHeader
          title={getPageTitle()}
          onMenuToggle={() => setMobileDrawerOpen(!mobileDrawerOpen)}
        />
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, flexGrow: 1 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
};
