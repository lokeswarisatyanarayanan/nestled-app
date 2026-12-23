import { useEffect } from 'react';

import { Redirect, type Href } from 'expo-router';

import { takeDevelopmentStartRoute } from '@/development/developmentStartRoute';
import { markWelcomeSeen } from '@/features/onboarding';
import { CouldNotOpenScreen } from '@/library/design/components/feedback/CouldNotOpenScreen';
import { HouseLoaderScreen } from '@/library/design/components/feedback/HouseLoaderScreen';
import { useSessionState } from '@/library/session/useSessionState';
import { useAppStore } from '@/library/state/useAppStore';

export default function Index() {
  const { status, tryAgain } = useSessionState();
  const onboarded = useAppStore(state => state.app.onboarded);
  const isSignedIn = status === 'withoutHouse' || status === 'ready';

  useEffect(() => {
    if (isSignedIn && !onboarded) markWelcomeSeen();
  }, [isSignedIn, onboarded]);

  if (status === 'loading') {
    return <HouseLoaderScreen message="Opening the house" />;
  }

  if (status === 'couldNotOpen') {
    return <CouldNotOpenScreen onTryAgain={() => tryAgain?.()} />;
  }

  const developmentStartRoute = takeDevelopmentStartRoute();
  if (developmentStartRoute) {
    return <Redirect href={developmentStartRoute} />;
  }

  if (status === 'signedOut') {
    if (!onboarded) return <Redirect href={'/(getting-in)/welcome' as Href} />;
    return <Redirect href={'/(getting-in)/sign-in' as Href} />;
  }

  if (status === 'withoutHouse') {
    return <Redirect href={'/(getting-in)/house' as Href} />;
  }

  return <Redirect href="/(tabs)/home" />;
}
