import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  Chip,
  Tooltip,
  alpha,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { authStorage } from '../../services/storage/authStorage';
import { ThemeSwitcher } from '../../components/common/ThemeSwitcher/ThemeSwitcher';

export const AdminHeader = ({ onMenuToggle, title }) => {
  const user = authStorage.getUser();

  return (
    <AppBar
      position="sticky"
      color="inherit"
      elevation={0}
      sx={{
        backgroundColor: (theme) => theme.palette.background.paper,
        borderBottom: (theme) => `1px solid ${theme.palette.divider}`,
        zIndex: (theme) => theme.zIndex.drawer + 1,
        transition: 'background-color 0.3s ease, border-color 0.3s ease',
      }}
    >
      <Toolbar
        sx={{
          justifyContent: 'space-between',
          px: { xs: 1.25, sm: 2, md: 3 },
          minHeight: { xs: 56, sm: 64 },
          gap: 1,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: { xs: 0.5, sm: 1 },
            minWidth: 0,
            flex: '1 1 auto',
          }}
        >
          <Tooltip title="Navigation Menu" arrow enterDelay={200}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={onMenuToggle}
              aria-label="Open navigation menu"
              sx={{
                display: { md: 'none' },
                mr: { xs: 0.5, sm: 1 },
                p: { xs: 0.75, sm: 1 },
                color: (theme) => theme.palette.text.primary,
                flexShrink: 0,
              }}
            >
              <MenuIcon sx={{ fontSize: { xs: 22, sm: 24 } }} />
            </IconButton>
          </Tooltip>
          <Typography
            variant="h6"
            component="h1"
            noWrap
            sx={{
              fontFamily: "'Cormorant Garamond', Georgia, serif",
              fontWeight: 700,
              fontSize: { xs: '0.95rem', sm: '1.1rem', md: '1.2rem' },
              color: (theme) => theme.palette.text.primary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              minWidth: 0,
            }}
          >
            {title}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.75, sm: 1.5 }, flexShrink: 0 }}>
          {/* Global Theme Switcher */}
          <ThemeSwitcher showLabel />

          <Chip
            label={user?.role || 'ADMIN'}
            size="small"
            sx={{
              backgroundColor: (theme) => alpha(theme.palette.primary.main, theme.palette.mode === 'dark' ? 0.16 : 0.1),
              color: 'primary.main',
              fontWeight: 700,
              fontSize: '0.7rem',
              display: { xs: 'none', md: 'inline-flex' },
            }}
          />

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Avatar
              sx={{
                width: 34,
                height: 34,
                backgroundColor: 'primary.main',
                color: 'primary.contrastText',
                fontSize: '0.85rem',
                fontWeight: 700,
              }}
            >
              {user?.fullName ? user.fullName[0] : 'A'}
            </Avatar>
            <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
              <Typography variant="body2" sx={{ fontWeight: 600, lineHeight: 1.2 }}>
                {user?.fullName || 'Admin User'}
              </Typography>
              <Typography variant="caption" color="text.secondary">
                {user?.email || 'admin@roopmohol.com'}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
};
