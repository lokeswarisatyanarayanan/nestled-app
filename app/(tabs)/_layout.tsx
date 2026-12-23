import React from 'react';

import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useTheme } from '@library/design/hooks';
import { layout } from '@library/design/theme';

import { NestledTabIcon, type NestledTabIconProps } from '@/library/design/components/Tab';
import {
  NestledTabButton,
  type NestledTabButtonProps,
} from '@/library/design/components/Tab/NestledTabButton';

function TabsLayout() {
  const insets = useSafeAreaInsets();
  const { colors, spacing } = useTheme();

  return (
    <Tabs
      screenOptions={({ route }: { route: { name: string } }) => ({
        headerShown: false,
        tabBarStyle: {
          height: layout.tabBar.height + insets.bottom,
          backgroundColor: colors.background.tabBar,
          borderTopWidth: 0,
          paddingBottom: insets.bottom + spacing.small,
          paddingTop: spacing.medium,
        },
        tabBarShowLabel: false,
        tabBarButton: (props: NestledTabButtonProps) => <NestledTabButton {...props} />,
        tabBarIcon: ({ focused }: Pick<NestledTabIconProps, 'focused'>) => (
          <NestledTabIcon routeName={route.name} focused={focused} />
        ),
      })}
    >
      <Tabs.Screen name="home" />
      <Tabs.Screen name="cart" />
      <Tabs.Screen name="letters" />
      <Tabs.Screen name="inventory" />
    </Tabs>
  );
}

export default TabsLayout;
