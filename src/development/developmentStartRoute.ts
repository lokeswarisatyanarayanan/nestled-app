import type { Href } from 'expo-router';

const requestedRoute = process.env.EXPO_PUBLIC_START_ROUTE;

export const developmentStartRoute: Href | null =
  __DEV__ && requestedRoute ? (requestedRoute as Href) : null;
