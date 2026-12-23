import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { Redirect } from 'expo-router';

import { useSessionState } from '@src/library/session/useSessionState';
import { useAppStore } from '@src/state';

import { developmentStartRoute } from '@/development/developmentStartRoute';

export default function Index() {
  const { status } = useSessionState();
  const onboarded = useAppStore(state => state.app.onboarded);

  if (developmentStartRoute) {
    return <Redirect href={developmentStartRoute} />;
  }

  if (!onboarded) {
    return <Redirect href="/(unauthenticated)/onboarding" />;
  }

  if (status === 'loading') {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (status !== 'ready') {
    return <Redirect href="/(unauthenticated)/login" />;
  }

  return <Redirect href="/(tabs)/home" />;
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
