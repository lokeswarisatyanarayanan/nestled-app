import { Platform, Settings } from 'react-native';

import type { Href } from 'expo-router';

const LAUNCH_ARGUMENT = 'startRoute';

let hasBeenTaken = false;

function requestedRoute(): string | undefined {
  const fromLaunch = Platform.OS === 'ios' ? Settings.get(LAUNCH_ARGUMENT) : undefined;
  return typeof fromLaunch === 'string' ? fromLaunch : process.env.EXPO_PUBLIC_START_ROUTE;
}

export function takeDevelopmentStartRoute(): Href | null {
  if (!__DEV__ || hasBeenTaken) return null;
  const route = requestedRoute();
  if (!route) return null;
  hasBeenTaken = true;
  return route as Href;
}
