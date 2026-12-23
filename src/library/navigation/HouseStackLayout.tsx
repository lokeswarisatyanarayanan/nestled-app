import React from 'react';

import { Redirect, Stack } from 'expo-router';

import { CouldNotOpenScreen } from '@/library/design/components/feedback/CouldNotOpenScreen';
import { HouseLoaderScreen } from '@/library/design/components/feedback/HouseLoaderScreen';
import { useSessionState } from '@/library/session/useSessionState';

export function HouseStackLayout() {
  const { status, tryAgain } = useSessionState();

  if (status === 'loading') {
    return <HouseLoaderScreen message="Opening the house" />;
  }

  if (status === 'couldNotOpen') {
    return <CouldNotOpenScreen onTryAgain={() => tryAgain?.()} />;
  }

  if (status !== 'ready') {
    return <Redirect href="/" />;
  }

  return <Stack screenOptions={{ headerShown: false }} />;
}
