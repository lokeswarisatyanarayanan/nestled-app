import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { haptics } from '@/library/haptics/haptics';

import { TabIcon, type TabIconName } from '../../icons/TabIcon';
import { colors, surfaceColors } from '../../theme/colors';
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

const MINIMUM_BOTTOM_GAP = 18;

export function TabBar({ items }: TabBarProps) {
  const insets = useSafeAreaInsets();
  const paper = surfaceColors.paper;

  return (
    <View
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, MINIMUM_BOTTOM_GAP) }]}
      accessibilityRole="tablist"
    >
      {items.map(item => {
        const color = item.selected ? paper.text : paper.muted;

        return (
          <Pressable
            key={item.key}
            style={[styles.tab, item.selected && styles.selectedTab]}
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
    borderTopWidth: layout.border.medium,
    borderTopColor: surfaceColors.paper.text,
    backgroundColor: surfaceColors.paper.background,
  },
  tab: {
    flex: 1,
    minHeight: layout.newTabBar.height,
    alignItems: 'center',
    gap: 1,
    paddingTop: spacing.xsmall - 1,
    borderTopWidth: layout.border.tabLine,
    borderTopColor: colors.transparent,
  },
  selectedTab: {
    borderTopColor: colors.meaning.needsYou,
  },
});
