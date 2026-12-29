import { useWindowDimensions } from 'react-native';

import { useRouter } from 'expo-router';

import { haptics } from '@/library/haptics/haptics';

import { markWelcomeSeen } from '../../domain/markWelcomeSeen';
import { ONBOARDING_ROUTES } from '../../domain/onboardingRoutes';

export function useWelcomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  return {
    width,
    height,
    pressPlay: () => {
      haptics.success();
      markWelcomeSeen();
      router.push(ONBOARDING_ROUTES.tour);
    },
    begin: () => {
      haptics.light();
      markWelcomeSeen();
      router.push(ONBOARDING_ROUTES.signIn);
    },
  };
}
