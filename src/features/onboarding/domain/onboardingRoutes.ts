import type { Href } from 'expo-router';

export const ONBOARDING_ROUTES = {
  welcome: '/(getting-in)/welcome' as Href,
  tour: '/(getting-in)/tour' as Href,
  signIn: '/(getting-in)/sign-in' as Href,
  makeAccount: '/(getting-in)/sign-in?new=1' as Href,
};
