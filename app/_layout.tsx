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
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Slot } from 'expo-router';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import Toast from 'react-native-toast-message';

import { Base } from '@components';
import { queryClient } from '@src/library/query';
import { toastConfig } from '@src/library/toast';
import { hydrateStoreFromSecureStorage, useAppStore } from '@src/state';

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
          <Slot />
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
