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
  IconButton,
  Tooltip,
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
import CloseIcon from '@mui/icons-material/Close';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authStorage } from '../../services/storage/authStorage';

export const AdminSidebar = ({ onItemClick }) => {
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
    if (onItemClick) onItemClick();
    authStorage.clear();
    navigate('/admin/login');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        width: '100%',
        p: 2,
        boxSizing: 'border-box',
        overflowY: 'auto',
        overflowX: 'hidden',
        WebkitOverflowScrolling: 'touch',
        '&::-webkit-scrollbar': {
          width: '4px',
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent',
        },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: 'rgba(0,0,0,0.15)',
          borderRadius: '4px',
        },
      }}
    >
      {/* Brand Header */}
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1, py: 1.5, mb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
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
        {onItemClick && (
          <Tooltip title="Close Sidebar" arrow>
            <IconButton
              onClick={onItemClick}
              size="small"
              aria-label="Close navigation menu"
              sx={{
                display: { xs: 'flex', md: 'none' },
                color: (theme) => theme.palette.text.secondary,
                p: 0.75,
                '&:hover': {
                  color: (theme) => theme.palette.text.primary,
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)',
                },
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Menu List */}
      <List sx={{ flexGrow: 1, py: 0 }}>
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path));

          return (
            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
              <Tooltip title={item.label} placement="right" arrow enterDelay={200}>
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
                          : `${theme.palette.primary.main}1F`
                        : 'transparent',
                    color: (theme) => (isActive ? theme.palette.primary.main : theme.palette.text.primary),
                    '&:hover': {
                      backgroundColor: (theme) =>
                        isActive
                          ? theme.palette.mode === 'dark'
                            ? 'rgba(255,255,255,0.15)'
                            : `${theme.palette.primary.main}2E`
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
              </Tooltip>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ my: 2 }} />

      {/* Footer Actions */}
      <List sx={{ py: 0 }}>
        <ListItem disablePadding sx={{ mb: 0.5 }}>
          <Tooltip title="View Customer Site" placement="right" arrow enterDelay={200}>
            <ListItemButton
              component={Link}
              to="/"
              target="_blank"
              onClick={onItemClick}
              sx={{ borderRadius: 2, py: 1 }}
            >
              <ListItemIcon sx={{ minWidth: 38, color: 'text.secondary' }}>
                <StorefrontOutlinedIcon />
              </ListItemIcon>
              <ListItemText primary="View Customer Site" primaryTypographyProps={{ fontSize: '0.875rem' }} />
            </ListItemButton>
          </Tooltip>
        </ListItem>

        <ListItem disablePadding>
          <Tooltip title="Log Out" placement="right" arrow enterDelay={200}>
            <ListItemButton onClick={handleLogout} sx={{ borderRadius: 2, py: 1, color: 'error.main' }}>
              <ListItemIcon sx={{ minWidth: 38, color: 'error.main' }}>
                <LogoutOutlinedIcon />
              </ListItemIcon>
              <ListItemText primary="Log Out" primaryTypographyProps={{ fontSize: '0.875rem', fontWeight: 600 }} />
            </ListItemButton>
          </Tooltip>
        </ListItem>
      </List>
    </Box>
  );
};
