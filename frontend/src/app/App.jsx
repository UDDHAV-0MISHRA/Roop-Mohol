import React, { useEffect, useState } from 'react';
import { AppProviders } from './providers';
import { AppRoutes } from './routes';
import { PageLoader } from '../components/common/PageLoader/PageLoader';
import '../styles/global.scss';

export const App = () => {
  const [splashState, setSplashState] = useState('visible'); // 'visible' | 'fading' | 'hidden'

  useEffect(() => {
    const fadeTimer = setTimeout(() => setSplashState('fading'), 950);
    const hideTimer = setTimeout(() => setSplashState('hidden'), 1400);
    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(hideTimer);
    };
  }, []);

  return (
    <AppProviders>
      {splashState !== 'hidden' && (
        <PageLoader fadingOut={splashState === 'fading'} />
      )}
      <AppRoutes />
    </AppProviders>
  );
};
