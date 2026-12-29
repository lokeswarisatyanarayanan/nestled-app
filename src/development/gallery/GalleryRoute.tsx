import React, { Suspense } from 'react';

import { Redirect } from 'expo-router';

const GalleryScreen = __DEV__
  ? React.lazy(() => import('./GalleryScreen').then(module => ({ default: module.GalleryScreen })))
  : null;

export function GalleryRoute() {
  if (!GalleryScreen) return <Redirect href="/" />;

  return (
    <Suspense fallback={null}>
      <GalleryScreen />
    </Suspense>
  );
}
