import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { haptics } from '@/library/haptics/haptics';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

export interface HeaderPillProps {
  label: string;
  onPress: () => void;
  onLongPress?: () => void;
  accessibilityLabel?: string;
  leading?: React.ReactNode;
}

export function HeaderPill({
  label,
  onPress,
  onLongPress,
  accessibilityLabel,
  leading,
}: HeaderPillProps) {
  const surface = useSurface();

  return (
    <Pressable
      style={[styles.pill, { borderColor: surface.text }, leading ? styles.withLeading : null]}
      onPress={() => {
        haptics.light();
        onPress();
      }}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
    >
      {leading}
      <NestledText variant="pill" numberOfLines={1} style={styles.label}>
        {label}
      </NestledText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  pill: {
    flexShrink: 0,
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: radius.headerPill * 2,
    paddingHorizontal: spacing.large,
    borderWidth: layout.border.medium,
    borderRadius: radius.headerPill,
  },
  withLeading: {
    flexShrink: 1,
    minHeight: layout.header.homeButton,
    paddingLeft: spacing.small,
    paddingRight: spacing.medium + spacing.xxsmall,
    borderRadius: radius.homePill,
    gap: spacing.xsmall,
  },
  label: {
    flexShrink: 1,
  },
});
