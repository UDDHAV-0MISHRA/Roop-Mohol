import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppThemeProvider } from '../context/ThemeContext';

export const AppProviders = ({ children }) => {
  return (
    <AppThemeProvider>
      <BrowserRouter>{children}</BrowserRouter>
    </AppThemeProvider>
  );
};
