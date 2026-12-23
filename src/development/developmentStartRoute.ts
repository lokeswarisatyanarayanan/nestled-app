import type { Href } from 'expo-router';

const requestedRoute = process.env.EXPO_PUBLIC_START_ROUTE;

let hasBeenTaken = false;

export function takeDevelopmentStartRoute(): Href | null {
  if (!__DEV__ || !requestedRoute || hasBeenTaken) return null;
  hasBeenTaken = true;
  return requestedRoute as Href;
}
