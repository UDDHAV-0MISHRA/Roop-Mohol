import React, { useState, useEffect, Suspense } from 'react';
import { Box, Drawer, Paper } from '@mui/material';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { PageLoader } from '../../components/common/PageLoader/PageLoader';
import { authStorage } from '../../services/storage/authStorage';

export const AdminLayout = () => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const location = useLocation();

  // Close mobile drawer automatically on location change
  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [location.pathname]);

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

  const SIDEBAR_WIDTH = sidebarCollapsed ? 76 : 248;

  return (
    <Box
      sx={{
        display: 'flex',
        minHeight: '100vh',
        width: '100%',
        backgroundColor: (theme) => theme.palette.background.default,
        transition: 'background-color 0.3s ease',
        overflowX: 'hidden',
      }}
    >
      {/* Desktop Fixed Sidebar */}
      <Box
        component="nav"
        sx={{
          width: { md: SIDEBAR_WIDTH },
          flexShrink: { md: 0 },
          display: { xs: 'none', md: 'block' },
          transition: 'width 0.22s ease',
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
            transition: 'width 0.22s ease, background-color 0.3s ease, border-color 0.3s ease',
          }}
        >
          <AdminSidebar
            collapsed={sidebarCollapsed}
            onToggleCollapse={() => setSidebarCollapsed((prev) => !prev)}
          />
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
          zIndex: (theme) => theme.zIndex.drawer + 2,
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: { xs: 'min(280px, 80vw)', sm: SIDEBAR_WIDTH },
            maxWidth: '100vw',
            height: '100%',
            backgroundColor: (theme) => theme.palette.background.paper,
            borderRight: (theme) => `1px solid ${theme.palette.divider}`,
            boxShadow: (theme) =>
              theme.palette.mode === 'dark'
                ? '4px 0 24px rgba(0,0,0,0.5)'
                : '4px 0 24px rgba(0,0,0,0.12)',
          },
          '& .MuiBackdrop-root': {
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            backdropFilter: 'blur(2px)',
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
          width: { xs: '100%', md: `calc(100% - ${SIDEBAR_WIDTH}px)` },
          minWidth: 0,
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          overflowX: 'hidden',
          transition: 'width 0.22s ease',
        }}
      >
        <AdminHeader
          title={getPageTitle()}
          onMenuToggle={() => setMobileDrawerOpen((prev) => !prev)}
        />
        <Box sx={{ p: { xs: 2, sm: 3, md: 4 }, flexGrow: 1, minWidth: 0, width: '100%', boxSizing: 'border-box' }}>
          <Suspense fallback={<PageLoader fullScreen={false} />}>
            <Outlet />
          </Suspense>
        </Box>
      </Box>
    </Box>
  );
};

