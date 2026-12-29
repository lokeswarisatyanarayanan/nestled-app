import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useSurface } from '../../surface/useSurface';
import { spacing } from '../../theme/spacing';

const BAR_HEIGHT = 6;

export interface ThinBarProps {
  fraction: number;
  isOver?: boolean;
}

export function ThinBar({ fraction, isOver = false }: ThinBarProps) {
  const surface = useSurface();
  const percent = Math.round(Math.max(0, Math.min(1, fraction)) * 100);

  return (
    <View
      style={[styles.track, { backgroundColor: surface.softLine }]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <View
        testID="thin-bar-fill"
        style={[
          styles.fill,
          { width: `${percent}%`, backgroundColor: isOver ? surface.needsYou : surface.text },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: BAR_HEIGHT,
    borderRadius: BAR_HEIGHT / 2,
    marginTop: -spacing.small,
    marginBottom: spacing.medium,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: BAR_HEIGHT / 2,
  },
});
