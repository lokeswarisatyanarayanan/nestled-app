import React from 'react';

import { Redirect } from 'expo-router';
import { Tabs } from 'expo-router/js-tabs';

import { CouldNotOpenScreen } from '@/library/design/components/feedback/CouldNotOpenScreen';
import { HouseLoaderScreen } from '@/library/design/components/feedback/HouseLoaderScreen';
import { TabsBelow } from '@/library/design/components/foundation/TabsBelow';
import { useSessionState } from '@/library/session/useSessionState';

import { RoutedTabBar } from './RoutedTabBar';

export function TabsLayout() {
  const { status, tryAgain } = useSessionState();

  if (status === 'loading') {
    return <HouseLoaderScreen message="Opening the house" />;
  }

  if (status === 'couldNotOpen') {
    return <CouldNotOpenScreen onTryAgain={() => tryAgain?.()} />;
  }

  if (status !== 'ready') {
    return <Redirect href="/" />;
  }

  return (
    <TabsBelow>
      <Tabs
        screenOptions={{ headerShown: false }}
        backBehavior="history"
        tabBar={props => <RoutedTabBar {...props} />}
      >
        <Tabs.Screen name="home" />
        <Tabs.Screen name="list" />
        <Tabs.Screen name="notes" />
        <Tabs.Screen name="money" />
      </Tabs>
    </TabsBelow>
  );
}
