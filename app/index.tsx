import { Redirect, type Href } from 'expo-router';

import { takeDevelopmentStartRoute } from '@/development/developmentStartRoute';
import { CouldNotOpenScreen } from '@/library/design/components/feedback/CouldNotOpenScreen';
import { HouseLoaderScreen } from '@/library/design/components/feedback/HouseLoaderScreen';
import { useSessionState } from '@/library/session/useSessionState';
import { useAppStore } from '@/library/state/useAppStore';

export default function Index() {
  const { status, tryAgain } = useSessionState();
  const onboarded = useAppStore(state => state.app.onboarded);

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

  if (!onboarded) {
    return <Redirect href={'/(getting-in)/welcome' as Href} />;
  }

  if (status === 'signedOut') {
    return <Redirect href={'/(getting-in)/sign-in' as Href} />;
  }

  if (status === 'withoutHouse') {
    return <Redirect href={'/(getting-in)/house' as Href} />;
  }

  return <Redirect href="/(tabs)/home" />;
}
