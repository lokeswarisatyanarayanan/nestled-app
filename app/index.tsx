import { Redirect } from 'expo-router';

import { useAppStore } from '@src/state';

export default function Index() {
  const authenticated = useAppStore(state => state.app.authenticated);
  const onboarded = useAppStore(state => state.app.onboarded);

  if (!onboarded) {
    return <Redirect href="/(unauthenticated)/onboarding" />;
  }

  if (!authenticated) {
    return <Redirect href="/(unauthenticated)/login" />;
  }

  return <Redirect href="/(tabs)/home" />;
}
