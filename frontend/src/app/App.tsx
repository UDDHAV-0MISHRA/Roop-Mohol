import React from 'react';
import { AppProviders } from './providers';
import { AppRoutes } from './routes';
import '../styles/global.scss';

export const App: React.FC = () => {
  return (
    <AppProviders>
      <AppRoutes />
    </AppProviders>
  );
};
