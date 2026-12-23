import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';

import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { IMFellDWPica_400Regular } from '@expo-google-fonts/im-fell-dw-pica';
import { NanumPenScript_400Regular } from '@expo-google-fonts/nanum-pen-script';
import { QueryClientProvider, useQuery } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import Toast from 'react-native-toast-message';

import { Base } from '@components';
import { queryClient } from '@src/library/query/queryClient';
import { SessionProvider, type SessionState } from '@src/library/session/SessionProvider';
import { toastConfig } from '@src/library/toast';
import { hydrateStoreFromSecureStorage, useAppStore } from '@src/state';

import { accountQueryOptions } from '@/features/account';
import { membershipQueryOptions } from '@/features/house';
import { startMocks } from '@/mocks/startMocks';

startMocks();

function useSessionFromAccountAndHouse(): SessionState {
  const accountQuery = useQuery(accountQueryOptions());
  const userId = accountQuery.data?.userId ?? '';
  const membershipQuery = useQuery({ ...membershipQueryOptions(userId), enabled: userId !== '' });

  if (accountQuery.isPending) return { status: 'loading', session: null };
  if (!accountQuery.data) return { status: 'signedOut', session: null };
  if (membershipQuery.isPending) return { status: 'loading', session: null };
  if (!membershipQuery.data) return { status: 'withoutHouse', session: null };

  return {
    status: 'ready',
    session: { userId, familyId: membershipQuery.data.familyId },
  };
}

function SessionFromAccountAndHouse({ children }: { children: React.ReactNode }) {
  return <SessionProvider value={useSessionFromAccountAndHouse()}>{children}</SessionProvider>;
}

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
    IMFellDWPica_400Regular,
    NanumPenScript_400Regular,
  });

  useEffect(() => {
    const bootstrap = async () => {
      const set = useAppStore.setState;
      await hydrateStoreFromSecureStorage(set);
      setReady(true);
    };

    bootstrap();
  }, []);

  if (!ready || !fontsLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <Base>
        <KeyboardProvider>
          <SessionFromAccountAndHouse>
            <Slot />
          </SessionFromAccountAndHouse>
          <Toast config={toastConfig} />
        </KeyboardProvider>
      </Base>
    </QueryClientProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
