import React from 'react';
import { Paper, BottomNavigation, BottomNavigationAction } from '@mui/material';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import { useLocation, useNavigate } from 'react-router-dom';

export const MobileBottomNav = ({ onOpenSearch }) => {
  const location = useLocation();
  const navigate = useNavigate();

  // Don't render inside admin dashboard routes
  if (location.pathname.startsWith('/admin')) {
    return null;
  }

  const getActiveTab = () => {
    const path = location.pathname;
    if (path === '/') return 0;
    if (path.startsWith('/categories')) return 1;
    if (path.startsWith('/products')) return 2;
    if (path.startsWith('/collections')) return 3;
    if (path.startsWith('/admin')) return 4;
    return 0;
  };

  return (
    <Paper
      sx={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1100,
        display: { xs: 'block', md: 'none' },
        borderTop: (theme) => `1px solid ${theme.palette.divider}`,
        pb: 'env(safe-area-inset-bottom, 0px)',
        backgroundColor: (theme) => theme.palette.background.paper,
      }}
      elevation={8}
    >
      <BottomNavigation
        showLabels
        value={getActiveTab()}
        sx={{
          height: 60,
          backgroundColor: 'transparent',
          '& .MuiBottomNavigationAction-root': {
            minWidth: 0,
            px: 0.5,
            color: 'text.secondary',
            '& .MuiBottomNavigationAction-label': {
              fontSize: '0.66rem',
              lineHeight: 1.2,
              whiteSpace: 'nowrap',
            },
            '&.Mui-selected': {
              color: 'primary.main',
              fontWeight: 600,
              '& .MuiBottomNavigationAction-label': {
                fontSize: '0.68rem',
              },
            },
          },
        }}
      >
        <BottomNavigationAction
          label="Home"
          icon={<HomeOutlinedIcon />}
          onClick={() => navigate('/')}
        />
        <BottomNavigationAction
          label="Categories"
          icon={<CategoryOutlinedIcon />}
          onClick={() => navigate('/categories')}
        />
        <BottomNavigationAction
          label="Search"
          icon={<SearchOutlinedIcon />}
          onClick={() => {
            if (onOpenSearch) {
              onOpenSearch();
            } else {
              navigate('/products');
            }
          }}
        />
        <BottomNavigationAction
          label="Collections"
          icon={<CollectionsBookmarkOutlinedIcon />}
          onClick={() => navigate('/collections')}
        />
        <BottomNavigationAction
          label="Admin"
          icon={<AdminPanelSettingsOutlinedIcon />}
          onClick={() => navigate('/admin/dashboard')}
        />
      </BottomNavigation>
    </Paper>
  );
};
