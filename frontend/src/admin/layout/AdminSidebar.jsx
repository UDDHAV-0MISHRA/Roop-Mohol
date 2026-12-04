import React from 'react';
import {
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  IconButton,
  Tooltip,
  Typography,
  Avatar,
  alpha,
  useTheme,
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
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import CloseIcon from '@mui/icons-material/Close';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authStorage } from '../../services/storage/authStorage';
import { BrandLogo } from '../../components/common/BrandLogo/BrandLogo';

const NAV_GROUPS = [
  {
    section: 'Overview',
    items: [
      { label: 'Dashboard', path: '/admin/dashboard', icon: <DashboardOutlinedIcon sx={{ fontSize: 18 }} /> },
    ],
  },
  {
    section: 'Catalog',
    items: [
      { label: 'Products', path: '/admin/products', icon: <Inventory2OutlinedIcon sx={{ fontSize: 18 }} /> },
      { label: 'Categories', path: '/admin/categories', icon: <CategoryOutlinedIcon sx={{ fontSize: 18 }} /> },
      { label: 'Brands', path: '/admin/brands', icon: <LoyaltyOutlinedIcon sx={{ fontSize: 18 }} /> },
      { label: 'Collections', path: '/admin/collections', icon: <CollectionsBookmarkOutlinedIcon sx={{ fontSize: 18 }} /> },
    ],
  },
  {
    section: 'Storefront',
    items: [
      { label: 'Banners', path: '/admin/banners', icon: <ViewCarouselOutlinedIcon sx={{ fontSize: 18 }} /> },
      { label: 'Enquiries', path: '/admin/enquiries', icon: <ContactMailOutlinedIcon sx={{ fontSize: 18 }} /> },
    ],
  },
];

export const AdminSidebar = ({ onItemClick, collapsed = false, onToggleCollapse }) => {
  const theme = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const user = authStorage.getUser();

  const primaryColor = theme.palette.primary.main;
  const isDark = theme.palette.mode === 'dark';

  const initials = (user?.fullName || 'Admin')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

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
        px: collapsed ? 1.25 : 1.75,
        py: 1.75,
        boxSizing: 'border-box',
        background: isDark
          ? `linear-gradient(180deg, ${theme.palette.background.paper} 0%, #161414 100%)`
          : `linear-gradient(180deg, ${theme.palette.background.paper} 0%, ${alpha(primaryColor, 0.03)} 100%)`,
        overflowY: 'auto',
        overflowX: 'hidden',
        WebkitOverflowScrolling: 'touch',
        '&::-webkit-scrollbar': { width: '4px' },
        '&::-webkit-scrollbar-track': { background: 'transparent' },
        '&::-webkit-scrollbar-thumb': {
          backgroundColor: alpha(primaryColor, 0.25),
          borderRadius: '4px',
        },
      }}
    >
      {/* Brand Header + Collapse/Close Toggle */}
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          px: collapsed ? 0 : 0.75,
          py: 1,
          mb: 1,
          minHeight: 48,
        }}
      >
        <Box component={Link} to="/admin/dashboard" sx={{ textDecoration: 'none', display: 'flex', alignItems: 'center' }}>
          {collapsed ? (
            <BrandLogo variant="mark" markHeight={34} />
          ) : (
            <BrandLogo variant="horizontal" size="xs" dark={isDark} subtitle="ADMIN PORTAL" />
          )}
        </Box>

        {/* Mobile Close Button */}
        {onItemClick && (
          <Tooltip title="Close Sidebar" arrow>
            <IconButton
              onClick={onItemClick}
              size="small"
              aria-label="Close navigation menu"
              sx={{
                display: { xs: 'flex', md: 'none' },
                color: theme.palette.text.secondary,
                '&:hover': {
                  color: theme.palette.text.primary,
                  backgroundColor: alpha(primaryColor, 0.08),
                },
              }}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Tooltip>
        )}

        {/* Desktop Collapse Toggle */}
        {onToggleCollapse && !collapsed && (
          <Tooltip title="Collapse sidebar" arrow>
            <IconButton
              onClick={onToggleCollapse}
              size="small"
              aria-label="Collapse sidebar"
              sx={{
                display: { xs: 'none', md: 'flex' },
                width: 30,
                height: 30,
                borderRadius: '10px',
                border: `1px solid ${theme.palette.divider}`,
                color: theme.palette.text.secondary,
                '&:hover': {
                  color: primaryColor,
                  borderColor: primaryColor,
                  backgroundColor: alpha(primaryColor, 0.08),
                },
              }}
            >
              <ChevronLeftIcon sx={{ fontSize: 17 }} />
            </IconButton>
          </Tooltip>
        )}
      </Box>

      {collapsed && onToggleCollapse && (
        <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'center', mb: 1 }}>
          <Tooltip title="Expand sidebar" placement="right" arrow>
            <IconButton
              onClick={onToggleCollapse}
              size="small"
              aria-label="Expand sidebar"
              sx={{
                width: 32,
                height: 32,
                borderRadius: '10px',
                border: `1px solid ${theme.palette.divider}`,
                color: theme.palette.text.secondary,
                '&:hover': {
                  color: primaryColor,
                  borderColor: primaryColor,
                  backgroundColor: alpha(primaryColor, 0.08),
                },
              }}
            >
              <ChevronRightIcon sx={{ fontSize: 17 }} />
            </IconButton>
          </Tooltip>
        </Box>
      )}

      <Divider sx={{ mb: 1.5 }} />

      {/* Grouped Navigation Menu */}
      <Box sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        {NAV_GROUPS.map((group) => (
          <Box key={group.section}>
            {!collapsed && (
              <Typography
                variant="caption"
                sx={{
                  px: 1.25,
                  mb: 0.5,
                  display: 'block',
                  fontWeight: 700,
                  fontSize: '0.64rem',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  color: theme.palette.text.secondary,
                  opacity: 0.78,
                }}
              >
                {group.section}
              </Typography>
            )}

            <List sx={{ py: 0 }}>
              {group.items.map((item) => {
                const isActive =
                  location.pathname === item.path ||
                  (item.path !== '/admin/dashboard' && location.pathname.startsWith(item.path));

                return (
                  <ListItem key={item.path} disablePadding sx={{ mb: 0.4 }}>
                    <Tooltip title={collapsed ? item.label : ''} placement="right" arrow enterDelay={150}>
                      <ListItemButton
                        component={Link}
                        to={item.path}
                        onClick={onItemClick}
                        sx={{
                          position: 'relative',
                          borderRadius: '12px',
                          minHeight: 40,
                          py: 0.65,
                          px: collapsed ? 0 : 1.1,
                          justifyContent: collapsed ? 'center' : 'flex-start',
                          background: isActive
                            ? `linear-gradient(135deg, ${alpha(primaryColor, isDark ? 0.22 : 0.14)} 0%, ${alpha(
                                primaryColor,
                                isDark ? 0.08 : 0.05
                              )} 100%)`
                            : 'transparent',
                          border: isActive
                            ? `1px solid ${alpha(primaryColor, 0.28)}`
                            : '1px solid transparent',
                          color: isActive ? primaryColor : theme.palette.text.primary,
                          transition: 'all 0.2s ease',
                          '&:hover': {
                            backgroundColor: isActive
                              ? alpha(primaryColor, 0.18)
                              : alpha(primaryColor, isDark ? 0.08 : 0.05),
                            transform: collapsed ? 'none' : 'translateX(2px)',
                          },
                        }}
                      >
                        {/* Active Left Indicator */}
                        {isActive && !collapsed && (
                          <Box
                            sx={{
                              position: 'absolute',
                              left: 0,
                              top: '22%',
                              bottom: '22%',
                              width: 3,
                              borderRadius: '0 4px 4px 0',
                              backgroundColor: primaryColor,
                            }}
                          />
                        )}

                        <ListItemIcon
                          sx={{
                            minWidth: collapsed ? 0 : 34,
                            justifyContent: 'center',
                          }}
                        >
                          <Box
                            sx={{
                              width: 28,
                              height: 28,
                              borderRadius: '8px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: isActive
                                ? primaryColor
                                : alpha(theme.palette.text.secondary, isDark ? 0.12 : 0.07),
                              color: isActive
                                ? theme.palette.primary.contrastText
                                : theme.palette.text.secondary,
                              transition: 'all 0.2s ease',
                            }}
                          >
                            {item.icon}
                          </Box>
                        </ListItemIcon>

                        {!collapsed && (
                          <ListItemText
                            primary={item.label}
                            primaryTypographyProps={{
                              fontWeight: isActive ? 700 : 500,
                              fontSize: '0.84rem',
                              noWrap: true,
                            }}
                          />
                        )}
                      </ListItemButton>
                    </Tooltip>
                  </ListItem>
                );
              })}
            </List>
          </Box>
        ))}
      </Box>

      <Divider sx={{ my: 1.5 }} />

      {/* Compact User Card */}
      {!collapsed && (
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.25,
            p: 1.1,
            mb: 1,
            borderRadius: '12px',
            backgroundColor: isDark ? 'rgba(255,255,255,0.04)' : alpha(primaryColor, 0.06),
            border: `1px solid ${theme.palette.divider}`,
          }}
        >
          <Avatar
            sx={{
              width: 32,
              height: 32,
              fontSize: '0.75rem',
              fontWeight: 700,
              backgroundColor: primaryColor,
              color: theme.palette.primary.contrastText,
            }}
          >
            {initials}
          </Avatar>
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="body2" noWrap sx={{ fontWeight: 700, fontSize: '0.78rem', lineHeight: 1.2 }}>
              {user?.fullName || 'Roopmohal Admin'}
            </Typography>
            <Typography variant="caption" noWrap color="text.secondary" sx={{ fontSize: '0.68rem', display: 'block' }}>
              {user?.email || 'admin@roopmohol.com'}
            </Typography>
          </Box>
        </Box>
      )}

      {/* Footer Actions */}
      <List sx={{ py: 0 }}>
        <ListItem disablePadding sx={{ mb: 0.4 }}>
          <Tooltip title={collapsed ? 'View Customer Site' : ''} placement="right" arrow>
            <ListItemButton
              component={Link}
              to="/"
              target="_blank"
              onClick={onItemClick}
              sx={{
                borderRadius: '12px',
                minHeight: 36,
                py: 0.5,
                px: collapsed ? 0 : 1.1,
                justifyContent: collapsed ? 'center' : 'flex-start',
                '&:hover': {
                  backgroundColor: alpha(primaryColor, 0.06),
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: collapsed ? 0 : 34, justifyContent: 'center', color: 'text.secondary' }}>
                <StorefrontOutlinedIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary="View Customer Site"
                  primaryTypographyProps={{ fontSize: '0.8rem', fontWeight: 500 }}
                />
              )}
            </ListItemButton>
          </Tooltip>
        </ListItem>

        <ListItem disablePadding>
          <Tooltip title={collapsed ? 'Log Out' : ''} placement="right" arrow>
            <ListItemButton
              onClick={handleLogout}
              sx={{
                borderRadius: '12px',
                minHeight: 36,
                py: 0.5,
                px: collapsed ? 0 : 1.1,
                justifyContent: collapsed ? 'center' : 'flex-start',
                color: 'error.main',
                '&:hover': {
                  backgroundColor: alpha('#DC2626', 0.08),
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: collapsed ? 0 : 34, justifyContent: 'center', color: 'error.main' }}>
                <LogoutOutlinedIcon sx={{ fontSize: 18 }} />
              </ListItemIcon>
              {!collapsed && (
                <ListItemText
                  primary="Log Out"
                  primaryTypographyProps={{ fontSize: '0.8rem', fontWeight: 600 }}
                />
              )}
            </ListItemButton>
          </Tooltip>
        </ListItem>
      </List>
    </Box>
  );
};
