import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { haptics } from '@/library/haptics/haptics';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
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
      style={[styles.pill, leading ? styles.withLeading : null]}
      onPress={() => {
        haptics.light();
        onPress();
      }}
      onLongPress={onLongPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
    >
      {leading}
      <NestledText variant="headerWord" color={surface.text} numberOfLines={1} style={styles.label}>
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
    minHeight: layout.touchTarget.minimum,
    minWidth: layout.touchTarget.minimum,
    justifyContent: 'flex-end',
  },
  withLeading: {
    flexShrink: 1,
    gap: spacing.small,
  },
  label: {
    flexShrink: 1,
  },
});
