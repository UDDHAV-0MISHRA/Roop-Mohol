import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { THEME_OPTIONS, createRoopmoholTheme } from '../styles/theme';

const ThemeContext = createContext(undefined);

const STORAGE_KEY = 'roopmohol_theme';

export const AppThemeProvider = ({ children }) => {
  const [themeId, setThemeIdState] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved && (saved === 'default' || saved === 'dark' || saved === 'purple' || saved === 'pink')) {
      return saved;
    }
    return 'default';
  });

  const muiTheme = useMemo(() => createRoopmoholTheme(themeId), [themeId]);

  const setTheme = (id) => {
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
    root.style.setProperty('--color-subtle', p.subtle || (p.mode === 'dark' ? '#291F1E' : '#FAF7F5'));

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

export const useAppTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useAppTheme must be used within an AppThemeProvider');
  }
  return context;
};
