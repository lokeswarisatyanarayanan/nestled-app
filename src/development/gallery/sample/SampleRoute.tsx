import React, { Suspense } from 'react';

import { Redirect } from 'expo-router';

const SampleScreen = __DEV__
  ? React.lazy(() => import('./SampleScreen').then(module => ({ default: module.SampleScreen })))
  : null;

export function SampleRoute() {
  if (!SampleScreen) return <Redirect href="/" />;

  return (
    <Suspense fallback={null}>
      <SampleScreen />
    </Suspense>
  );
}
