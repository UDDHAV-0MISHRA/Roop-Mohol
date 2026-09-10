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
  Chip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import SearchIcon from '@mui/icons-material/Search';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import SparklesIcon from '@mui/icons-material/AutoAwesome';
import { useNavigate, useLocation, Link } from 'react-router-dom';

interface HeaderProps {
  onSearch?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onSearch }) => {
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const location = useLocation();

  const handleSearchSubmit = (e: React.FormEvent) => {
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
          backgroundColor: '#1C1A1A',
          color: '#E8ABA3',
          py: 0.75,
          px: 2,
          textAlign: 'center',
          fontSize: '0.8125rem',
          letterSpacing: '0.04em',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 1,
        }}
      >
        <SparklesIcon sx={{ fontSize: 14, color: '#D4AF37' }} />
        <span>Free Express Delivery on orders above ₹999 | 100% Authentic Luxury Formulations</span>
      </Box>

      {/* Main Sticky Header */}
      <AppBar
        position="sticky"
        color="inherit"
        elevation={1}
        sx={{
          backgroundColor: '#FFFFFF',
          borderBottom: '1px solid #EAE3DD',
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters sx={{ height: { xs: 64, md: 74 } }}>
            {/* Mobile Hamburger Button */}
            <IconButton
              edge="start"
              color="inherit"
              aria-label="menu"
              onClick={() => setMobileDrawerOpen(true)}
              sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }}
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
                gap: 1.25,
                textDecoration: 'none',
                mr: { xs: 'auto', md: 4 },
              }}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1C1A1A 0%, #B86B60 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#D4AF37',
                  fontWeight: 700,
                  fontSize: '0.9rem',
                  fontFamily: "'Playfair Display', serif",
                  boxShadow: '0 2px 8px rgba(184, 107, 96, 0.3)',
                }}
              >
                RM
              </Box>
              <Box>
                <Typography
                  variant="h5"
                  component="div"
                  sx={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#1C1A1A',
                    lineHeight: 1.1,
                  }}
                >
                  ROOPMOHOL
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: "'Outfit', sans-serif",
                    letterSpacing: '0.22em',
                    color: '#B86B60',
                    fontSize: '0.625rem',
                    fontWeight: 600,
                    display: 'block',
                  }}
                >
                  HAUTE COSMETICS
                </Typography>
              </Box>
            </Box>

            {/* Desktop Navigation Links */}
            <Box
              sx={{
                display: { xs: 'none', md: 'flex' },
                alignItems: 'center',
                gap: 2.5,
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
                      fontSize: '0.9375rem',
                      fontWeight: isActive ? 600 : 500,
                      color: isActive ? '#B86B60' : '#453E3A',
                      position: 'relative',
                      py: 0.5,
                      '&::after': {
                        content: '""',
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        width: isActive ? '100%' : '0%',
                        height: '2px',
                        backgroundColor: '#B86B60',
                        transition: 'all 0.25s ease-in-out',
                      },
                      '&:hover': {
                        color: '#B86B60',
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

            {/* Desktop Search Bar */}
            <Box
              component="form"
              onSubmit={handleSearchSubmit}
              sx={{
                display: { xs: 'none', sm: 'flex' },
                alignItems: 'center',
                backgroundColor: '#F7F3F0',
                borderRadius: '50px',
                px: 2,
                py: 0.6,
                width: { sm: 220, md: 260 },
                border: '1px solid #EBE4DE',
                transition: 'all 0.2s ease',
                '&:focus-within': {
                  borderColor: '#B86B60',
                  backgroundColor: '#FFFFFF',
                  boxShadow: '0 0 0 3px rgba(184, 107, 96, 0.1)',
                  width: { sm: 240, md: 300 },
                },
              }}
            >
              <SearchIcon sx={{ color: '#9E948E', fontSize: 20, mr: 1 }} />
              <InputBase
                placeholder="Search lipsticks, serums..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                sx={{
                  fontSize: '0.875rem',
                  fontFamily: "'Outfit', sans-serif",
                  width: '100%',
                }}
              />
            </Box>

            {/* Admin Portal Quick Link */}
            <Box sx={{ ml: 2 }}>
              <MuiButton
                component={Link}
                to="/admin/dashboard"
                variant="outlined"
                size="small"
                startIcon={<AdminPanelSettingsIcon />}
                sx={{
                  borderColor: '#EAE3DD',
                  color: '#4A4440',
                  fontSize: '0.8125rem',
                  borderRadius: '20px',
                  px: 1.75,
                  '&:hover': {
                    borderColor: '#B86B60',
                    color: '#B86B60',
                    backgroundColor: '#FDF7F5',
                  },
                }}
              >
                Admin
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
          sx: { width: 280, p: 2 },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', pb: 2 }}>
          <Typography variant="h6" sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 700 }}>
            ROOPMOHOL
          </Typography>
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
              backgroundColor: '#F7F3F0',
              borderRadius: '8px',
              p: 1,
              border: '1px solid #EBE4DE',
            }}
          >
            <SearchIcon sx={{ color: '#9E948E', mr: 1 }} />
            <InputBase
              placeholder="Search products..."
              fullWidth
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              sx={{ fontSize: '0.9rem' }}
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
                  '&:hover': { backgroundColor: '#FDF7F5' },
                }}
              >
                <ListItemText
                  primary={link.label}
                  primaryTypographyProps={{
                    fontWeight: location.pathname === link.path ? 700 : 500,
                    color: location.pathname === link.path ? '#B86B60' : 'inherit',
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
          <Divider sx={{ my: 2 }} />
          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/admin/dashboard"
              onClick={() => setMobileDrawerOpen(false)}
              sx={{ borderRadius: 2 }}
            >
              <AdminPanelSettingsIcon sx={{ mr: 1.5, color: '#B86B60' }} />
              <ListItemText primary="Admin Portal" />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
};
