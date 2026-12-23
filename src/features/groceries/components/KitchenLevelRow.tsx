import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { useSurface } from '@/library/design/surface/useSurface';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';

import { LevelPicker } from './LevelPicker';
import type { Level } from '../domain/Level';

const MINIMUM_ROW_HEIGHT = 66;

interface KitchenLevelRowProps {
  name: string;
  level: Level;
  onChangeLevel: (level: Level) => void;
  onRemove?: () => void;
}

export function KitchenLevelRow({ name, level, onChangeLevel, onRemove }: KitchenLevelRowProps) {
  const surface = useSurface();

  return (
    <View style={[styles.row, { borderBottomColor: surface.line }]}>
      <NestledText variant="rowTitleCompact" style={styles.name}>
        {name}
      </NestledText>
      {onRemove ? (
        <NestledButton
          label="Remove"
          accessibilityLabel={`Remove ${name}`}
          variant="danger"
          size="small"
          onPress={onRemove}
        />
      ) : (
        <LevelPicker itemName={name} value={level} onChange={onChangeLevel} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    minHeight: MINIMUM_ROW_HEIGHT,
    borderBottomWidth: layout.border.thin,
  },
  name: {
    flex: 1,
    minWidth: 0,
  },
});
