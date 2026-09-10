import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeId, THEME_OPTIONS, ThemeOption, createRoopmoholTheme } from '../styles/theme';

interface ThemeContextType {
  themeId: ThemeId;
  setTheme: (id: ThemeId) => void;
  availableThemes: ThemeOption[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const STORAGE_KEY = 'roopmohol_theme';

export const AppThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeId;
    if (saved && (saved === 'default' || saved === 'dark' || saved === 'purple' || saved === 'pink')) {
      return saved;
    }
    return 'default';
  });

  const muiTheme = useMemo(() => createRoopmoholTheme(themeId), [themeId]);

  const setTheme = (id: ThemeId) => {
    setThemeIdState(id);
    localStorage.setItem(STORAGE_KEY, id);
  };

  useEffect(() => {
    // Update document root attributes and CSS variables for non-MUI elements
    const root = document.documentElement;
    root.setAttribute('data-theme', themeId);

    const p = muiTheme.palette;
    root.style.setProperty('--color-primary', p.primary.main);
    root.style.setProperty('--color-primary-dark', p.primary.dark);
    root.style.setProperty('--color-primary-light', p.primary.light);
    root.style.setProperty('--color-secondary', p.secondary.main);
    root.style.setProperty('--color-bg-default', p.background.default);
    root.style.setProperty('--color-bg-paper', p.background.paper);
    root.style.setProperty('--color-text-primary', p.text.primary);
    root.style.setProperty('--color-text-secondary', p.text.secondary);
    root.style.setProperty('--color-divider', p.divider);

    document.body.style.backgroundColor = p.background.default;
    document.body.style.color = p.text.primary;
  }, [themeId, muiTheme]);

  return (
    <ThemeContext.Provider value={{ themeId, setTheme, availableThemes: THEME_OPTIONS }}>
      <ThemeProvider theme={muiTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  );
};

export const useAppTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within an AppThemeProvider');
  }
  return context;
};
