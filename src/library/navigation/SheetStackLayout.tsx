import React from 'react';

import { Redirect, Stack } from 'expo-router';

import { colors } from '@/library/design/theme/colors';
import { useSessionState } from '@/library/session/useSessionState';

const SHEET_OPTIONS = {
  headerShown: false,
  animation: 'none' as const,
  contentStyle: { backgroundColor: colors.transparent },
};

export function SheetStackLayout() {
  const { status } = useSessionState();

  if (status === 'loading' || status === 'couldNotOpen') return null;

  if (status !== 'ready') {
    return <Redirect href="/" />;
  }

  return <Stack screenOptions={SHEET_OPTIONS} />;
}
