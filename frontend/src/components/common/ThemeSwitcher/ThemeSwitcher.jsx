import React, { useState } from 'react';
import {
  Box,
  Button,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Typography,
  Tooltip,
  alpha,
} from '@mui/material';
import PaletteOutlinedIcon from '@mui/icons-material/PaletteOutlined';
import CheckIcon from '@mui/icons-material/Check';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { useAppTheme } from '../../../context/ThemeContext';

export const ThemeSwitcher = ({ showLabel = false, sx }) => {
  const { themeId, setTheme, availableThemes } = useAppTheme();
  const [anchorEl, setAnchorEl] = useState(null);

  const currentThemeObj = availableThemes.find((t) => t.id === themeId) || availableThemes[0];

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleSelect = (id) => {
    setTheme(id);
    handleClose();
  };

  return (
    <>
      <Tooltip title={`Theme: ${currentThemeObj.name}`}>
        <Button
          variant="outlined"
          size="small"
          onClick={handleOpen}
          aria-label={`Theme: ${currentThemeObj.name}`}
          sx={{
            borderRadius: '20px',
            height: 36,
            minHeight: 36,
            px: { xs: 0.9, sm: 1.4 },
            minWidth: { xs: 36, sm: 'auto' },
            borderColor: (theme) => theme.palette.divider,
            color: (theme) => theme.palette.text.primary,
            backgroundColor: (theme) => theme.palette.background.paper,
            fontSize: '0.78rem',
            fontWeight: 600,
            '&:hover': {
              borderColor: currentThemeObj.primaryColor,
              backgroundColor: (theme) => alpha(currentThemeObj.primaryColor, 0.08),
            },
            ...sx,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.5, sm: 0.75 } }}>
            <PaletteOutlinedIcon sx={{ color: currentThemeObj.primaryColor, fontSize: 17 }} />
            <Box
              component="span"
              sx={{
                display: { xs: showLabel ? 'inline-block' : 'none', sm: 'inline-block' },
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: `linear-gradient(135deg, ${currentThemeObj.primaryColor} 50%, ${currentThemeObj.secondaryColor} 50%)`,
                border: '1px solid rgba(0,0,0,0.15)',
                flexShrink: 0,
              }}
            />
            {showLabel && (
              <Box component="span" sx={{ display: { xs: 'none', lg: 'inline' } }}>
                {currentThemeObj.label}
              </Box>
            )}
            <KeyboardArrowDownIcon sx={{ fontSize: 15, display: { xs: 'none', sm: 'inline-flex' } }} />
          </Box>
        </Button>
      </Tooltip>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
        PaperProps={{
          elevation: 4,
          sx: {
            borderRadius: '16px',
            mt: 1,
            minWidth: 230,
            border: (theme) => `1px solid ${theme.palette.divider}`,
            backgroundColor: (theme) => theme.palette.background.paper,
          },
        }}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <Box sx={{ px: 2, py: 1, borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}>
          <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', letterSpacing: '0.08em' }}>
            SELECT COLOR THEME
          </Typography>
        </Box>

        {availableThemes.map((option) => {
          const isSelected = themeId === option.id;
          return (
            <MenuItem
              key={option.id}
              onClick={() => handleSelect(option.id)}
              sx={{
                py: 1.1,
                px: 2,
                backgroundColor: (theme) =>
                  isSelected ? alpha(option.primaryColor, theme.palette.mode === 'dark' ? 0.18 : 0.09) : 'transparent',
                '&:hover': {
                  backgroundColor: (theme) =>
                    alpha(option.primaryColor, theme.palette.mode === 'dark' ? 0.24 : 0.14),
                },
              }}
            >
              <ListItemIcon sx={{ minWidth: 34 }}>
                <Box
                  sx={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${option.primaryColor} 55%, ${option.secondaryColor} 100%)`,
                    border: (theme) => `2px solid ${theme.palette.background.paper}`,
                    boxShadow: '0 0 4px rgba(0,0,0,0.22)',
                  }}
                />
              </ListItemIcon>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
                    <span>{option.icon}</span>
                    <span>{option.name}</span>
                  </Box>
                }
                primaryTypographyProps={{
                  fontSize: '0.825rem',
                  fontWeight: isSelected ? 700 : 500,
                  color: isSelected ? option.primaryColor : 'text.primary',
                }}
              />
              {isSelected && <CheckIcon sx={{ fontSize: 17, color: option.primaryColor, ml: 1 }} />}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};
