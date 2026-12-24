import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { LevelButtons, type PressedLevel } from '@/library/design/components/inputs/LevelButtons';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';

interface AtHomeRowProps {
  label: string;
  itemName: string;
  level: PressedLevel | null;
  onChange: (level: PressedLevel | null) => void;
}

export function AtHomeRow({ label, itemName, level, onChange }: AtHomeRowProps) {
  return (
    <View style={styles.row}>
      <NestledText variant="rowTitleRegular" style={styles.label}>
        {label}
      </NestledText>
      <LevelButtons itemName={itemName} value={level} onChange={onChange} />
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: layout.row.kitchen,
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.medium,
    paddingVertical: spacing.small,
  },
  label: {
    flex: 1,
    minWidth: 0,
  },
});
