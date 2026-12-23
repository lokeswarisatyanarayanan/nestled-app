import React from 'react';

import { SafeAreaProvider } from 'react-native-safe-area-context';

import { ThemeProvider } from '@providers/ThemeProvider';

import type { BaseProps } from './types';

export const Base = ({ children }: BaseProps): React.JSX.Element => {
  return (
    <SafeAreaProvider>
      <ThemeProvider>{children}</ThemeProvider>
    </SafeAreaProvider>
  );
};
