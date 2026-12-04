import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Container,
  IconButton,
  InputBase,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  Button as MuiButton,
  alpha,
  useTheme,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SparklesIcon from '@mui/icons-material/AutoAwesome';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { BrandLogo } from '../../common/BrandLogo/BrandLogo';
import { ThemeSwitcher } from '../../common/ThemeSwitcher/ThemeSwitcher';
import { authStorage } from '../../../services/storage/authStorage';

export const Header = ({ onSearch, onOpenMobileSearch }) => {
  const theme = useTheme();
  const isDark = theme.palette.mode === 'dark';
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthenticated = authStorage.isAuthenticated();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      if (onSearch) onSearch(searchQuery.trim());
    }
  };

  const navLinks = [
    { label: 'Home', path: '/' },
    { label: 'Shop All', path: '/products' },
    { label: 'Categories', path: '/categories' },
    { label: 'Brands', path: '/brands' },
    { label: 'Collections', path: '/collections' },
    { label: 'About Us', path: '/about' },
    { label: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Announcement Bar */}
      <Box
        sx={{
          backgroundColor: isDark ? '#181515' : theme.palette.text.primary,
          color: isDark ? theme.palette.primary.light : '#FAF5F0',
          py: 0.75,
          px: { xs: 1.5, sm: 2 },
          textAlign: 'center',
          fontSize: { xs: '0.7rem', sm: '0.8rem' },
          letterSpacing: '0.03em',
          lineHeight: 1.35,
          borderBottom: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
        }}
      >
        <SparklesIcon sx={{ fontSize: 13, color: 'secondary.main', verticalAlign: 'middle', mr: 0.6 }} />
        <span>Free Express Delivery above ₹999 • 100% Authentic Luxury Formulations</span>
      </Box>

      {/* Main Sticky Header */}
      <AppBar
        position="sticky"
        color="inherit"
        elevation={1}
        sx={{
          backgroundColor: theme.palette.background.paper,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 1, sm: 2.5, md: 3 } }}>
          <Toolbar disableGutters sx={{ minHeight: { xs: 58, sm: 64, md: 70 }, gap: { xs: 0.5, sm: 1 } }}>
            {/* Mobile / Tablet Hamburger Button */}
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={() => setMobileDrawerOpen(true)}
              sx={{ display: { xs: 'flex', md: 'none' }, flexShrink: 0, mr: { xs: 0.25, sm: 0.5 } }}
            >
              <MenuIcon />
            </IconButton>

            {/* Brand Logo */}
            <Box
              component={Link}
              to="/"
              sx={{
                display: 'flex',
                alignItems: 'center',
                textDecoration: 'none',
                mr: { xs: 'auto', md: 1.5, lg: 3 },
                minWidth: 0,
                overflow: 'hidden',
                flexShrink: 1,
              }}
            >
              <Box sx={{ display: { xs: 'flex', sm: 'none' } }}>
                <BrandLogo variant="horizontal" size="xs" dark={isDark} />
              </Box>
              <Box sx={{ display: { xs: 'none', sm: 'flex' } }}>
                <BrandLogo variant="horizontal" size="sm" dark={isDark} />
              </Box>
            </Box>

            {/* Desktop Navigation Links */}
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: { md: 1.35, lg: 2.25 },
                mx: 'auto',
              }}
            >
              {navLinks.map((item) => {
                const isActive =
                  item.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.path);

                return (
                  <Typography
                    key={item.path}
                    component={Link}
                    to={item.path}
                    sx={{
                      fontSize: { md: '0.8rem', lg: '0.88rem' },
                      fontWeight: isActive ? 700 : 500,
                      color: isActive ? 'primary.main' : 'text.primary',
                      position: 'relative',
                      py: 0.5,
                      whiteSpace: 'nowrap',
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: isActive ? '100%' : '0%',
                        height: '2px',
                        backgroundColor: theme.palette.primary.main,
                        transition: 'all 0.25s ease-in-out',
                      },
                      '&:hover': {
                        color: 'primary.main',
                        '&::after': {
                          width: '100%',
                        },
                      },
                    }}
                  >
                    {item.label}
                  </Typography>
                );
              })}
            </Box>

            {/* Tablet-only & Desktop Search Bar */}
            <Box
              component="form"
              onSubmit={handleSearchSubmit}
              sx={{
                display: { xs: 'none', sm: 'flex', md: 'none', lg: 'flex' },
                alignItems: 'center',
                backgroundColor: theme.palette.subtle || theme.palette.background.default,
                borderRadius: '20px',
                height: 36,
                px: 1.75,
                width: { sm: 190, lg: 230 },
                border: `1px solid ${theme.palette.divider}`,
                transition: 'all 0.2s ease',
                flexShrink: 0,
                '&:focus-within': {
                  borderColor: theme.palette.primary.main,
                  backgroundColor: theme.palette.background.paper,
                  boxShadow: `0 0 0 3px ${alpha(theme.palette.primary.main, 0.12)}`,
                  width: { sm: 215, lg: 260 },
                },
              }}
            >
              <SearchIcon sx={{ color: 'text.secondary', fontSize: 18, mr: 1 }} />
              <InputBase
                placeholder="Search lipsticks, serums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                  fontSize: '0.825rem',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  color: 'text.primary',
                  width: '100%',
                }}
              />
            </Box>

            {/* Compact Search Icon on xs and md (900-1199px) */}
            {onOpenMobileSearch && (
              <IconButton
                aria-label="Search products"
                onClick={onOpenMobileSearch}
                sx={{
                  display: { xs: 'flex', sm: 'none', md: 'flex', lg: 'none' },
                  width: { xs: 32, sm: 36 },
                  height: 36,
                  color: 'text.primary',
                  border: `1px solid ${theme.palette.divider}`,
                  flexShrink: 0,
                }}
              >
                <SearchIcon sx={{ fontSize: { xs: 16, sm: 18 } }} />
              </IconButton>
            )}

            {/* Theme Switcher */}
            <Box sx={{ flexShrink: 0 }}>
              <ThemeSwitcher />
            </Box>

            {/* Admin / Login Quick Link */}
            <Box sx={{ flexShrink: 0 }}>
              <MuiButton
                component={Link}
                to={isAuthenticated ? '/admin/dashboard' : '/login'}
                variant="outlined"
                size="small"
                startIcon={<AdminPanelSettingsIcon sx={{ fontSize: { xs: 15, sm: 18 } }} />}
                sx={{
                  borderColor: theme.palette.divider,
                  color: theme.palette.text.primary,
                  fontSize: { xs: '0.72rem', sm: '0.8125rem' },
                  borderRadius: '20px',
                  height: 36,
                  minHeight: 36,
                  minWidth: { xs: 'auto', sm: 64 },
                  px: { xs: 1, sm: 1.75 },
                  whiteSpace: 'nowrap',
                  '& .MuiButton-startIcon': {
                    mr: { xs: 0.4, sm: 0.75 },
                    ml: 0,
                  },
                  '&:hover': {
                    borderColor: theme.palette.primary.main,
                    color: theme.palette.primary.main,
                    backgroundColor: alpha(theme.palette.primary.main, 0.08),
                  },
                }}
              >
                <Box component="span" sx={{ display: { xs: isAuthenticated ? 'none' : 'inline', sm: 'inline' } }}>
                  {isAuthenticated ? 'Dashboard' : 'Login'}
                </Box>
                {isAuthenticated && (
                  <Box component="span" sx={{ display: { xs: 'inline', sm: 'none' } }}>
                    Admin
                  </Box>
                )}
              </MuiButton>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      {/* Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        PaperProps={{
          sx: {
            width: 280,
            p: 2,
            backgroundColor: theme.palette.background.paper,
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 2 }}>
          <BrandLogo variant="horizontal" size="xs" dark={isDark} />
          <IconButton onClick={() => setMobileDrawerOpen(false)} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider sx={{ mb: 2 }} />

        {/* Mobile Search Input in Drawer */}
        <Box component="form" onSubmit={handleSearchSubmit} sx={{ mb: 2 }}>
          <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              backgroundColor: theme.palette.subtle || theme.palette.background.default,
              borderRadius: '20px',
              height: 36,
              px: 1.5,
              border: `1px solid ${theme.palette.divider}`,
            }}
          >
            <SearchIcon sx={{ color: 'text.secondary', fontSize: 18, mr: 1 }} />
            <InputBase
              placeholder="Search products..."
              fullWidth
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ fontSize: '0.84rem', color: 'text.primary' }}
            />
          </Box>
        </Box>

        <List>
          {navLinks.map((link) => (
            <ListItem key={link.path} disablePadding>
              <ListItemButton
                component={Link}
                to={link.path}
                onClick={() => setMobileDrawerOpen(false)}
                sx={{
                  borderRadius: 2,
                  mb: 0.5,
                  '&:hover': { backgroundColor: alpha(theme.palette.primary.main, 0.08) },
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontWeight: location.pathname === link.path ? 700 : 500,
                    color: location.pathname === link.path ? 'primary.main' : 'inherit',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          <Divider sx={{ my: 2 }} />
          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to={isAuthenticated ? '/admin/dashboard' : '/login'}
              onClick={() => setMobileDrawerOpen(false)}
              sx={{ borderRadius: 2 }}
            >
              <AdminPanelSettingsIcon sx={{ mr: 1.5, color: 'primary.main' }} />
              <ListItemText primary={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'} />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};
