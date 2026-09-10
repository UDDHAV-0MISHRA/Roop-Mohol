import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  IconButton,
  Avatar,
  Chip,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Tooltip,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import CheckIcon from '@mui/icons-material/Check';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { authStorage } from '../../services/storage/authStorage';
import { useAppTheme } from '../../context/ThemeContext';
import { ThemeId } from '../../styles/theme';

interface AdminHeaderProps {
  onMenuToggle: () => void;
  title: string;
}

export const AdminHeader: React.FC<AdminHeaderProps> = ({ onMenuToggle, title }) => {
  const user = authStorage.getUser();
  const { themeId, setTheme, availableThemes } = useAppTheme();
  const [themeAnchorEl, setThemeAnchorEl] = useState<null | HTMLElement>(null);

  const handleOpenThemeMenu = (event: React.MouseEvent<HTMLElement>) => {
    setThemeAnchorEl(event.currentTarget);
  };

  const handleCloseThemeMenu = () => {
    setThemeAnchorEl(null);
  };

  const handleSelectTheme = (id: ThemeId) => {
    setTheme(id);
    handleCloseThemeMenu();
  };

  const currentThemeObj = availableThemes.find((t) => t.id === themeId) || availableThemes[0];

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
      <Toolbar sx={{ justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <IconButton
            color="inherit"
            edge="start"
            onClick={onMenuToggle}
            sx={{ display: { md: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Playfair Display', serif",
              fontWeight: 700,
              fontSize: { xs: '1.1rem', sm: '1.35rem' },
              color: (theme) => theme.palette.text.primary,
            }}
          >
            {title}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 2 } }}>
          {/* Theme Option Selector */}
          <Tooltip title="Change Dashboard Theme">
            <Button
              variant="outlined"
              size="small"
              onClick={handleOpenThemeMenu}
              startIcon={<PaletteOutlinedIcon sx={{ color: currentThemeObj.primaryColor }} />}
              endIcon={<KeyboardArrowDownIcon sx={{ fontSize: 16 }} />}
              sx={{
                borderRadius: '20px',
                px: { xs: 1.2, sm: 1.8 },
                py: 0.6,
                minHeight: 36,
                borderColor: (theme) => theme.palette.divider,
                color: (theme) => theme.palette.text.primary,
                backgroundColor: (theme) => theme.palette.background.paper,
                fontSize: { xs: '0.75rem', sm: '0.825rem' },
                fontWeight: 600,
                textTransform: 'capitalize',
                '&:hover': {
                  borderColor: currentThemeObj.primaryColor,
                  backgroundColor: (theme) =>
                    theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.03)',
                },
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                <Box
                  component="span"
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    backgroundColor: currentThemeObj.primaryColor,
                    display: 'inline-block',
                    border: '1px solid rgba(0,0,0,0.15)',
                    flexShrink: 0,
                  }}
                />
                <Typography
                  component="span"
                  sx={{
                    fontSize: '0.825rem',
                    fontWeight: 500,
                    color: 'text.secondary',
                    display: { xs: 'none', sm: 'inline' },
                  }}
                >
                </Typography>
                {/* <Typography
                  component="span"
                  sx={{
                    fontSize: '0.825rem',
                    fontWeight: 700,
                    color: 'text.primary',
                  }}
                >
                  {currentThemeObj.label}
                </Typography> */}
              </Box>
            </Button>
          </Tooltip>

          {/* Theme Options Dropdown Menu */}
          <Menu
            anchorEl={themeAnchorEl}
            open={Boolean(themeAnchorEl)}
            onClose={handleCloseThemeMenu}
            PaperProps={{
              elevation: 4,
              sx: {
                borderRadius: 3,
                mt: 1,
                minWidth: 210,
                border: (theme) => `1px solid ${theme.palette.divider}`,
                backgroundColor: (theme) => theme.palette.background.paper,
              },
            }}
            transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
          >
            <Box sx={{ px: 2, py: 1, borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}>
              <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', letterSpacing: '0.05em' }}>
                SELECT DASHBOARD THEME
              </Typography>
            </Box>

            {availableThemes.map((option) => {
              const isSelected = themeId === option.id;
              return (
                <MenuItem
                  key={option.id}
                  onClick={() => handleSelectTheme(option.id)}
                  sx={{
                    py: 1.2,
                    px: 2,
                    backgroundColor: isSelected
                      ? (theme) => (theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.04)')
                      : 'transparent',
                    fontWeight: isSelected ? 700 : 500,
                    '&:hover': {
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.06)',
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <Box
                      sx={{
                        width: 16,
                        height: 16,
                        borderRadius: '50%',
                        backgroundColor: option.primaryColor,
                        border: '2px solid #FFFFFF',
                        boxShadow: '0 0 4px rgba(0,0,0,0.2)',
                      }}
                    />
                  </ListItemIcon>
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <span>{option.icon}</span>
                        <span>{option.name}</span>
                      </Box>
                    }
                    primaryTypographyProps={{
                      fontSize: '0.875rem',
                      fontWeight: isSelected ? 700 : 500,
                      color: isSelected ? 'primary.main' : 'text.primary',
                    }}
                  />
                  {isSelected && (
                    <CheckIcon
                      sx={{
                        fontSize: 18,
                        color: 'primary.main',
                        ml: 1,
                      }}
                    />
                  )}
                </MenuItem>
              );
            })}
          </Menu>

          <Chip
            label={user?.role || 'ADMIN'}
            size="small"
            sx={{
              backgroundColor: (theme) =>
                theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(184, 107, 96, 0.1)',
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
                backgroundColor: (theme) => (theme.palette.mode === 'dark' ? 'primary.main' : '#1C1A1A'),
                color: (theme) => (theme.palette.mode === 'dark' ? '#121111' : '#D4AF37'),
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
