import React from 'react';
import { StyleSheet, View } from 'react-native';

import { StatBox } from '@/library/design/components/boxes/StatBox';
import { spacing } from '@/library/design/theme/spacing';

import type { HouseStat } from './useHouseStats';

interface HouseStatsProps {
  stats: HouseStat[];
}

export function HouseStats({ stats }: HouseStatsProps) {
  return (
    <View style={styles.row}>
      {stats.map(stat => (
        <StatBox
          key={stat.key}
          number={stat.number}
          label={stat.label}
          tone={stat.tone}
          onPress={stat.onPress}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    gap: spacing.medium,
    marginTop: spacing.large,
  },
});
