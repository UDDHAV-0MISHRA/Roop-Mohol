import { createTheme, alpha } from '@mui/material/styles';

export const THEME_OPTIONS = [
  {
    id: 'default',
    name: 'Rose Velvet (Signature)',
    label: 'Rose Velvet',
    primaryColor: '#B6685D',
    secondaryColor: '#C9A14A',
    bgColor: '#FBF7F4',
    icon: '🌹',
  },
  {
    id: 'dark',
    name: 'Obsidian Gold (Dark)',
    label: 'Obsidian',
    primaryColor: '#E2A296',
    secondaryColor: '#D9B44A',
    bgColor: '#111010',
    icon: '🌙',
  },
  {
    id: 'purple',
    name: 'Amethyst Orchid (Plum)',
    label: 'Amethyst',
    primaryColor: '#7E3AF2',
    secondaryColor: '#D97706',
    bgColor: '#FAF6FF',
    icon: '🔮',
  },
  {
    id: 'pink',
    name: 'Petal Blush (Sakura)',
    label: 'Petal Blush',
    primaryColor: '#DB2777',
    secondaryColor: '#D97706',
    bgColor: '#FDF4F8',
    icon: '🌸',
  },
  {
    id: 'emerald',
    name: 'Botanical Jade (Clean)',
    label: 'Botanical',
    primaryColor: '#0F766E',
    secondaryColor: '#C9A14A',
    bgColor: '#F4FAF8',
    icon: '🌿',
  },
];

const PALETTES = {
  default: {
    mode: 'light',
    primary: {
      main: '#B6685D',
      dark: '#944C42',
      light: '#E5A99F',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#C9A14A',
      dark: '#9E7B2E',
      light: '#F5E7B8',
      contrastText: '#1C1A1A',
    },
    text: {
      primary: '#241F1E',
      secondary: '#6B625D',
    },
    background: {
      default: '#FBF7F4',
      paper: '#FFFFFF',
    },
    divider: '#EAE0D8',
    subtle: '#F6ECE6',
  },
  dark: {
    mode: 'dark',
    primary: {
      main: '#E2A296',
      dark: '#B87366',
      light: '#F2C6BD',
      contrastText: '#141111',
    },
    secondary: {
      main: '#D9B44A',
      dark: '#A88628',
      light: '#F5E7B8',
      contrastText: '#141111',
    },
    text: {
      primary: '#F7F2EE',
      secondary: '#AFA6A0',
    },
    background: {
      default: '#111010',
      paper: '#1B1818',
    },
    divider: '#2E2827',
    subtle: '#241E1D',
  },
  purple: {
    mode: 'light',
    primary: {
      main: '#7E3AF2',
      dark: '#5B21B6',
      light: '#B692F6',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#D97706',
      dark: '#B45309',
      light: '#FDE68A',
      contrastText: '#1F1235',
    },
    text: {
      primary: '#1F1235',
      secondary: '#675682',
    },
    background: {
      default: '#FAF6FF',
      paper: '#FFFFFF',
    },
    divider: '#E8DCF9',
    subtle: '#F2E9FE',
  },
  pink: {
    mode: 'light',
    primary: {
      main: '#DB2777',
      dark: '#9D174D',
      light: '#F472B6',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#D97706',
      dark: '#B45309',
      light: '#FDE68A',
      contrastText: '#2B1020',
    },
    text: {
      primary: '#2B1020',
      secondary: '#7A4B65',
    },
    background: {
      default: '#FDF4F8',
      paper: '#FFFFFF',
    },
    divider: '#F8D4E6',
    subtle: '#FCE8F2',
  },
  emerald: {
    mode: 'light',
    primary: {
      main: '#0F766E',
      dark: '#115E59',
      light: '#5EEAD4',
      contrastText: '#FFFFFF',
    },
    secondary: {
      main: '#C9A14A',
      dark: '#9E7B2E',
      light: '#F5E7B8',
      contrastText: '#132A27',
    },
    text: {
      primary: '#132A27',
      secondary: '#4B6B66',
    },
    background: {
      default: '#F4FAF8',
      paper: '#FFFFFF',
    },
    divider: '#D6EBE6',
    subtle: '#E6F4F1',
  },
};

export const createRoopmoholTheme = (themeId = 'default') => {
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
      subtle: p.subtle,
    },
    typography: {
      fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      h1: {
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontWeight: 700,
        letterSpacing: '-0.015em',
        lineHeight: 1.15,
        fontSize: '2.35rem',
        '@media (max-width: 900px)': {
          fontSize: '1.95rem',
        },
        '@media (max-width: 600px)': {
          fontSize: '1.65rem',
        },
      },
      h2: {
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontWeight: 700,
        letterSpacing: '-0.01em',
        lineHeight: 1.2,
        fontSize: '1.85rem',
        '@media (max-width: 900px)': {
          fontSize: '1.6rem',
        },
        '@media (max-width: 600px)': {
          fontSize: '1.4rem',
        },
      },
      h3: {
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontWeight: 700,
        letterSpacing: '-0.005em',
        lineHeight: 1.22,
        fontSize: '1.55rem',
        '@media (max-width: 900px)': {
          fontSize: '1.35rem',
        },
        '@media (max-width: 600px)': {
          fontSize: '1.2rem',
        },
      },
      h4: {
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontWeight: 700,
        lineHeight: 1.25,
        fontSize: '1.32rem',
        '@media (max-width: 600px)': {
          fontSize: '1.125rem',
        },
      },
      h5: {
        fontFamily: "'Cormorant Garamond', Georgia, serif",
        fontWeight: 700,
        lineHeight: 1.3,
        fontSize: '1.1rem',
        '@media (max-width: 600px)': {
          fontSize: '0.98rem',
        },
      },
      h6: {
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontWeight: 600,
        lineHeight: 1.35,
        fontSize: '0.92rem',
        '@media (max-width: 600px)': {
          fontSize: '0.85rem',
        },
      },
      body1: {
        fontSize: '0.875rem',
        lineHeight: 1.55,
        '@media (max-width: 600px)': {
          fontSize: '0.825rem',
        },
      },
      body2: {
        fontSize: '0.8rem',
        lineHeight: 1.5,
        '@media (max-width: 600px)': {
          fontSize: '0.76rem',
        },
      },
      caption: {
        fontSize: '0.74rem',
      },
      overline: {
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        fontSize: '0.7rem',
        fontWeight: 700,
        letterSpacing: '0.16em',
        lineHeight: 1.4,
      },
      button: {
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        textTransform: 'none',
        fontWeight: 600,
        fontSize: '0.8125rem',
        letterSpacing: '0.02em',
        '@media (max-width: 600px)': {
          fontSize: '0.78rem',
        },
      },
    },
    shape: {
      borderRadius: 10,
    },
    components: {
      MuiCssBaseline: {
        styleOverrides: {
          html: {
            overflowX: 'hidden',
            maxWidth: '100%',
          },
          body: {
            backgroundColor: p.background.default,
            color: p.text.primary,
            overflowX: 'hidden',
            maxWidth: '100%',
            transition: 'background-color 0.3s ease, color 0.3s ease',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            padding: '0 16px',
            height: 36,
            minHeight: 36,
            minWidth: 36,
            boxSizing: 'border-box',
            boxShadow: 'none',
            fontSize: '0.8125rem',
            transition: 'all 0.25s ease-in-out',
            '@media (max-width: 600px)': {
              height: 36,
              minHeight: 36,
              padding: '0 14px',
              fontSize: '0.78rem',
            },
            '&:hover': {
              transform: 'translateY(-1px)',
              boxShadow: `0 6px 20px ${alpha(p.primary.main, 0.3)}`,
            },
          },
          sizeSmall: {
            height: 36,
            minHeight: 36,
            padding: '0 14px',
          },
          sizeLarge: {
            height: 36,
            minHeight: 36,
            padding: '0 22px',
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
      MuiIconButton: {
        styleOverrides: {
          root: {
            width: 36,
            height: 36,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 16,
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
            fontSize: '0.8125rem',
          },
          head: {
            backgroundColor: isDark ? alpha(p.primary.main, 0.1) : p.subtle,
            color: p.text.primary,
            fontWeight: 700,
            fontSize: '0.8rem',
          },
        },
      },
      MuiChip: {
        styleOverrides: {
          root: {
            borderRadius: 16,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 20,
            backgroundColor: p.background.paper,
            fontSize: '0.825rem',
            boxSizing: 'border-box',
            '&:not(.MuiInputBase-multiline)': {
              height: 36,
              minHeight: 36,
            },
            '& fieldset': {
              borderColor: p.divider,
              borderRadius: 20,
            },
            '& .MuiOutlinedInput-notchedOutline legend': {
              float: 'unset',
            },
            '&:hover fieldset': {
              borderColor: p.primary.light,
            },
            '&.Mui-focused fieldset': {
              borderColor: p.primary.main,
              borderWidth: 2,
            },
          },
          input: {
            textAlign: 'left',
            padding: '0 12px !important',
            height: '100%',
            boxSizing: 'border-box',
            '&::placeholder': {
              textAlign: 'left',
              opacity: 0.7,
            },
            '&:not(.MuiInputBase-inputMultiline)': {
              padding: '0 12px !important',
            },
          },
        },
      },
      MuiInputLabel: {
        styleOverrides: {
          root: {
            textAlign: 'left',
            transformOrigin: 'top left',
            color: p.text.secondary,
            fontSize: '0.825rem',
            transform: 'translate(12px, 8px) scale(1)',
            '&.MuiInputLabel-sizeSmall': {
              transform: 'translate(12px, 8px) scale(1)',
            },
            '&.MuiInputLabel-shrink': {
              transform: 'translate(12px, -9px) scale(0.75)',
            },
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
