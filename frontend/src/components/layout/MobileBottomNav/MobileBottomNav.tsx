import React from 'react';
import { Paper, BottomNavigation, BottomNavigationAction } from '@mui/material';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import AdminPanelSettingsOutlinedIcon from '@mui/icons-material/AdminPanelSettingsOutlined';
import { useLocation, useNavigate } from 'react-router-dom';

interface MobileBottomNavProps {
  onOpenSearch?: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ onOpenSearch }) => {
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
        borderTop: '1px solid #EAE3DD',
        pb: 'env(safe-area-inset-bottom, 0px)',
        backgroundColor: '#FFFFFF',
      }}
      elevation={8}
    >
      <BottomNavigation
        showLabels
        value={getActiveTab()}
        sx={{
          height: 60,
          '& .MuiBottomNavigationAction-root': {
            minWidth: 'auto',
            color: '#7D7571',
            '&.Mui-selected': {
              color: '#B86B60',
              fontWeight: 600,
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
