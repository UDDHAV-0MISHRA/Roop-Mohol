import React from 'react';
import { AppProviders } from './providers';
import { AppRoutes } from './routes';
import '../styles/global.scss';

export const App = () => {
  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  );
};
