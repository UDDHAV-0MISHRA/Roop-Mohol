import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
} from '@mui/material';
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import LoyaltyOutlinedIcon from '@mui/icons-material/LoyaltyOutlined';
import CollectionsBookmarkOutlinedIcon from '@mui/icons-material/CollectionsBookmarkOutlined';
import ViewCarouselOutlinedIcon from '@mui/icons-material/ViewCarouselOutlined';
import ContactMailOutlinedIcon from '@mui/icons-material/ContactMailOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import LogoutOutlinedIcon from '@mui/icons-material/LogoutOutlined';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authStorage } from '../../services/storage/authStorage';

interface AdminSidebarProps {
  onItemClick?: () => void;
}

export const AdminSidebar: React.FC<AdminSidebarProps> = ({ onItemClick }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { label: 'Dashboard', path: '/admin/dashboard', icon: <DashboardOutlinedIcon /> },
    { label: 'Products', path: '/admin/products', icon: <Inventory2OutlinedIcon /> },
    { label: 'Categories', path: '/admin/categories', icon: <CategoryOutlinedIcon /> },
    { label: 'Brands', path: '/admin/brands', icon: <LoyaltyOutlinedIcon /> },
    { label: 'Collections', path: '/admin/collections', icon: <CollectionsBookmarkOutlinedIcon /> },
    { label: 'Banners', path: '/admin/banners', icon: <ViewCarouselOutlinedIcon /> },
    { label: 'Enquiries', path: '/admin/enquiries', icon: <ContactMailOutlinedIcon /> },
  ];

  const handleLogout = () => {
    authStorage.clear();
    navigate('/admin/login');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', p: 2 }}>
      {/* Brand Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, px: 1, py: 1.5, mb: 2 }}>
        <Box
          sx={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: (theme) =>
              `linear-gradient(135deg, ${theme.palette.mode === 'dark' ? '#333' : '#1C1A1A'} 0%, ${theme.palette.primary.main} 100%)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: (theme) => theme.palette.secondary.main,
            fontWeight: 700,
            fontSize: '0.9rem',
            fontFamily: "'Playfair Display', serif",
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          }}
        >
          RM
        </Box>
        <Box>
          <Typography variant="h6" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, lineHeight: 1.1 }}>
            ROOPMOHOL
          </Typography>
          <Typography variant="caption" sx={{ color: 'primary.main', fontWeight: 600, letterSpacing: '0.1em' }}>
            ADMIN
          </Typography>
        </Box>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Menu List */}
      <List sx={{ flexGrow: 1 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path));

          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={onItemClick}
                sx={{
                  borderRadius: 2,
                  py: 1,
                  backgroundColor: (theme) =>
                    isActive
                      ? theme.palette.mode === 'dark'
                        ? 'rgba(255,255,255,0.1)'
                        : 'rgba(184, 107, 96, 0.12)'
                      : 'transparent',
                  color: (theme) => (isActive ? theme.palette.primary.main : theme.palette.text.primary),
                  '&:hover': {
                    backgroundColor: (theme) =>
                      isActive
                        ? theme.palette.mode === 'dark'
                          ? 'rgba(255,255,255,0.15)'
                          : 'rgba(184, 107, 96, 0.18)'
                        : theme.palette.mode === 'dark'
                        ? 'rgba(255,255,255,0.05)'
                        : 'rgba(0,0,0,0.04)',
                  },
                }}
              >
                <ListItemIcon sx={{ minWidth: 38, color: (theme) => (isActive ? theme.palette.primary.main : theme.palette.text.secondary) }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 700 : 500,
                    fontSize: '0.9rem',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ my: 2 }} />

      {/* Footer Actions */}
      <List>
        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <ListItemButton component={Link} to="/" target="_blank" sx={{ borderRadius: 2, py: 1 }}>
            <ListItemIcon sx={{ minWidth: 38, color: '#7D7571' }}>
              <StorefrontOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="View Customer Site" primaryTypographyProps={{ fontSize: '0.875rem' }} />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, py: 1, color: '#D32F2F' }}>
            <ListItemIcon sx={{ minWidth: 38, color: '#D32F2F' }}>
              <LogoutOutlinedIcon />
            </ListItemIcon>
            <ListItemText primary="Log Out" primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 600 }} />
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );
};
