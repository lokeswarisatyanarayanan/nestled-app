import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { PlusIcon } from '@/library/design/icons/PlusIcon';
import { useSurface } from '@/library/design/surface/useSurface';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';
import { haptics } from '@/library/haptics/haptics';

interface SuggestionRowProps {
  title: string;
  subtitle?: string;
  accessibilityLabel: string;
  onAdd?: () => void;
}

export function SuggestionRow({ title, subtitle, accessibilityLabel, onAdd }: SuggestionRowProps) {
  const surface = useSurface();

  return (
    <Pressable
      style={[styles.row, { borderBottomColor: surface.line }]}
      disabled={!onAdd}
      onPress={() => {
        haptics.light();
        onAdd?.();
      }}
      accessibilityRole={onAdd ? 'button' : 'text'}
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled: !onAdd }}
    >
      <View style={styles.text}>
        <NestledText variant="rowTitleRegular" color={onAdd ? surface.text : surface.muted}>
          {title}
        </NestledText>
        {subtitle ? (
          <NestledText variant="caption" color={surface.muted}>
            {subtitle}
          </NestledText>
        ) : null}
      </View>
      {onAdd ? <PlusIcon color={surface.text} /> : null}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: layout.row.regular,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    paddingVertical: spacing.small,
    borderBottomWidth: layout.border.thin,
  },
  text: {
    flex: 1,
    minWidth: 0,
  },
});
