import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { haptics } from '@/library/haptics/haptics';

import { TabIcon, type TabIconName } from '../../icons/TabIcon';
import { surfaceColors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

export interface TabBarItem {
  key: string;
  label: string;
  icon: TabIconName;
  selected: boolean;
  onPress: () => void;
}

interface TabBarProps {
  items: TabBarItem[];
}

export function TabBar({ items }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const paper = surfaceColors.paper;

  return (
    <View
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, layout.tabBar.bottomGap) }]}
      accessibilityRole="tablist"
    >
      {items.map(item => {
        const color = item.selected ? paper.text : paper.muted;

        return (
          <Pressable
            key={item.key}
            style={styles.tab}
            onPress={() => {
              haptics.select();
              item.onPress();
            }}
            accessibilityRole="tab"
            accessibilityLabel={item.label}
            accessibilityState={{ selected: item.selected }}
          >
            <TabIcon name={item.icon} color={color} selected={item.selected} />
            <NestledText variant={item.selected ? 'tabSelected' : 'tab'} color={color}>
              {item.label}
            </NestledText>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    borderTopWidth: layout.border.thin,
    borderTopColor: surfaceColors.paper.softLine,
    backgroundColor: surfaceColors.paper.background,
  },
  tab: {
    flex: 1,
    minHeight: layout.tabBar.height - layout.tabBar.bottomGap,
    alignItems: 'center',
    gap: spacing.xxsmall,
    paddingTop: layout.tabBar.topPadding,
  },
});
