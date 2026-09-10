import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { AppThemeProvider } from '../context/ThemeContext';

interface ProvidersProps {
  children: React.ReactNode;
}

export const AppProviders: React.FC<ProvidersProps> = ({ children }) => {
  return (
    <AppThemeProvider>
      <BrowserRouter>{children}</BrowserRouter>
    </AppThemeProvider>
  );
};
