import React, { Suspense } from 'react';

import { Redirect } from 'expo-router';

const DevelopmentPanelScreen = __DEV__
  ? React.lazy(() =>
      import('./DevelopmentPanelScreen').then(module => ({
        default: module.DevelopmentPanelScreen,
      })),
    )
  : null;

export function DevelopmentPanelRoute() {
  if (!DevelopmentPanelScreen) return <Redirect href="/" />;

  return (
    <Suspense fallback={null}>
      <DevelopmentPanelScreen />
    </Suspense>
  );
}
