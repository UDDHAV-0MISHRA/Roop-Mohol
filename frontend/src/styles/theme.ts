import { createTheme, Theme, alpha } from '@mui/material/styles';

export type ThemeId = 'default' | 'dark' | 'purple' | 'pink';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  label: string;
  primaryColor: string;
  bgColor: string;
  icon: string;
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'default',
    name: 'Default (Rose Gold)',
    label: 'Rose Gold',
    primaryColor: '#B86B60',
    bgColor: '#FAF7F5',
    icon: '🌹',
  },
  {
    id: 'dark',
    name: 'Dark (Obsidian)',
    label: 'Dark',
    primaryColor: '#D4AF37',
    bgColor: '#121111',
    icon: '🌙',
  },
  {
    id: 'purple',
    name: 'Purple (Amethyst)',
    label: 'Purple',
    primaryColor: '#7C3AED',
    bgColor: '#FAF5FF',
    icon: '🔮',
  },
  {
    id: 'pink',
    name: 'Pink (Blossom)',
    label: 'Pink',
    primaryColor: '#EC4899',
    bgColor: '#FDF2F8',
    icon: '🌸',
  },
];

interface PaletteDef {
  mode: 'light' | 'dark';
  primary: { main: string; dark: string; light: string; contrastText: string };
  secondary: { main: string; dark: string; light: string; contrastText: string };
  text: { primary: string; secondary: string };
  background: { default: string; paper: string };
  divider: string;
  subtle: string;
}

const PALETTES: Record<ThemeId, PaletteDef> = {
  default: {
    mode: 'light',
    primary: {
      main: '#B86B60',
      dark: '#9C5248',
      light: '#E8ABA3',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#D4AF37',
      dark: '#AA851E',
      light: '#F5E7B8',
      contrastText: '#1C1A1A',
    },
    text: {
      primary: '#1C1A1A',
      secondary: '#66605C',
    },
    background: {
      default: '#FAF7F5',
      paper: '#FFFFFF',
    },
    divider: '#EAE3DD',
    subtle: '#FDF2F0',
  },
  dark: {
    mode: 'dark',
    primary: {
      main: '#E5A89E',
      dark: '#B86B60',
      light: '#F0C4BD',
      contrastText: '#121111',
    },
    secondary: {
      main: '#D4AF37',
      dark: '#AA851E',
      light: '#F5E7B8',
      contrastText: '#121111',
    },
    text: {
      primary: '#F5F2F0',
      secondary: '#A8A29E',
    },
    background: {
      default: '#121111',
      paper: '#1C1A1A',
    },
    divider: '#2D2928',
    subtle: '#291F1E',
  },
  purple: {
    mode: 'light',
    primary: {
      main: '#7C3AED',
      dark: '#5B21B6',
      light: '#A78BFA',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#F59E0B',
      dark: '#D97706',
      light: '#FCD34D',
      contrastText: '#1E1035',
    },
    text: {
      primary: '#1E1035',
      secondary: '#6B5B82',
    },
    background: {
      default: '#FAF5FF',
      paper: '#FFFFFF',
    },
    divider: '#E9D5FF',
    subtle: '#F3E8FF',
  },
  pink: {
    mode: 'light',
    primary: {
      main: '#EC4899',
      dark: '#BE185D',
      light: '#F472B6',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#F59E0B',
      dark: '#D97706',
      light: '#FCD34D',
      contrastText: '#280D1E',
    },
    text: {
      primary: '#280D1E',
      secondary: '#784666',
    },
    background: {
      default: '#FDF2F8',
      paper: '#FFFFFF',
    },
    divider: '#FBCFE8',
    subtle: '#FCE7F3',
  },
};

export const createRoopmoholTheme = (themeId: ThemeId = 'default'): Theme => {
  const p = PALETTES[themeId] || PALETTES.default;
  const isDark = p.mode === 'dark';

  return createTheme({
    palette: {
      mode: p.mode,
      primary: p.primary,
      secondary: p.secondary,
      text: p.text,
      background: p.background,
      divider: p.divider,
    },
    typography: {
      fontFamily: "'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      h1: {
        fontFamily: "'Playfair Display', Georgia, serif",
        fontWeight: 600,
        letterSpacing: '-0.02em',
      },
      h2: {
        fontFamily: "'Playfair Display', Georgia, serif",
        fontWeight: 600,
        letterSpacing: '-0.01em',
      },
      h3: {
        fontFamily: "'Playfair Display', Georgia, serif",
        fontWeight: 600,
      },
      h4: {
        fontFamily: "'Playfair Display', Georgia, serif",
        fontWeight: 600,
      },
      h5: {
        fontFamily: "'Playfair Display', Georgia, serif",
        fontWeight: 500,
      },
      h6: {
        fontFamily: "'Outfit', sans-serif",
        fontWeight: 600,
      },
      button: {
        textTransform: 'none',
        fontWeight: 600,
        letterSpacing: '0.04em',
      },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            backgroundColor: p.background.default,
            color: p.text.primary,
            transition: 'background-color 0.3s ease, color 0.3s ease',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            padding: '10px 22px',
            minHeight: 44,
            boxShadow: 'none',
            transition: 'all 0.25s ease-in-out',
            '&:hover': {
              transform: 'translateY(-1px)',
              boxShadow: `0 6px 20px ${alpha(p.primary.main, 0.3)}`,
            },
          },
          containedPrimary: {
            backgroundColor: p.primary.main,
            color: p.primary.contrastText,
            '&:hover': {
              backgroundColor: p.primary.dark,
            },
          },
          outlinedPrimary: {
            borderColor: p.primary.main,
            color: p.primary.main,
            '&:hover': {
              backgroundColor: alpha(p.primary.main, 0.08),
              borderColor: p.primary.dark,
            },
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundColor: p.background.paper,
            boxShadow: isDark
              ? '0 4px 20px rgba(0, 0, 0, 0.4)'
              : '0 4px 20px rgba(28, 26, 26, 0.05)',
            border: `1px solid ${p.divider}`,
            transition: 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)',
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            backgroundColor: p.background.paper,
            backgroundImage: 'none',
          },
        },
      },
      MuiAppBar: {
        styleOverrides: {
          root: {
            backgroundColor: p.background.paper,
            color: p.text.primary,
            borderBottom: `1px solid ${p.divider}`,
            boxShadow: isDark
              ? '0 2px 14px rgba(0, 0, 0, 0.3)'
              : '0 2px 14px rgba(28, 26, 26, 0.04)',
          },
        },
      },
      MuiTableCell: {
        styleOverrides: {
          root: {
            borderColor: p.divider,
            color: p.text.primary,
          },
          head: {
            backgroundColor: isDark ? alpha(p.primary.main, 0.1) : p.subtle,
            color: p.text.primary,
            fontWeight: 700,
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 6,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 8,
            backgroundColor: p.background.paper,
            '& fieldset': {
              borderColor: p.divider,
            },
            '&:hover fieldset': {
              borderColor: p.primary.light,
            },
            '&.Mui-focused fieldset': {
              borderColor: p.primary.main,
              borderWidth: 2,
            },
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            color: p.text.secondary,
            '&.Mui-focused': {
              color: p.primary.main,
            },
          },
        },
      },
    },
  });
};

export const roopmoholTheme = createRoopmoholTheme('default');
