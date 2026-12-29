import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

import { TabIcon, type TabIconName } from '../../icons/TabIcon';
import { usePressFeedback } from '../../motion/usePressFeedback';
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

function Tab({ label, icon, selected, onPress }: TabBarItem) {
  const feedback = usePressFeedback('tab');
  const paper = surfaceColors.paper;
  const color = selected ? paper.text : paper.muted;

  return (
    <Pressable
      style={styles.tab}
      onPress={() => {
        haptics.select();
        sounds.key();
        onPress();
      }}
      onPressIn={feedback.onPressIn}
      onPressOut={feedback.onPressOut}
      accessibilityRole="tab"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
    >
      <Animated.View style={feedback.moveStyle}>
        <TabIcon name={icon} color={color} selected={selected} />
      </Animated.View>
      <NestledText variant={selected ? 'tabSelected' : 'tab'} color={color}>
        {label}
      </NestledText>
    </Pressable>
  );
}

export function TabBar({ items }: TabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={[styles.bar, { paddingBottom: Math.max(insets.bottom, layout.tabBar.bottomGap) }]}
      accessibilityRole="tablist"
    >
      {items.map(({ key, ...item }) => (
        <Tab key={key} {...item} />
      ))}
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
