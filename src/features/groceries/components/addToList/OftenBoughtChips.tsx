import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { PlusIcon } from '@/library/design/icons/PlusIcon';
import { useSurface } from '@/library/design/surface/useSurface';
import { layout } from '@/library/design/theme/constants';
import { radius } from '@/library/design/theme/radius';
import { spacing } from '@/library/design/theme/spacing';
import { haptics } from '@/library/haptics/haptics';

interface OftenBoughtChipsProps {
  names: string[];
  onAdd: (name: string) => void;
}

export function OftenBoughtChips({ names, onAdd }: OftenBoughtChipsProps) {
  const surface = useSurface();

  if (names.length === 0) return null;

  return (
    <View style={styles.section}>
      <NestledText variant="label">You often buy</NestledText>
      <View style={styles.chips}>
        {names.map(name => (
          <Pressable
            key={name}
            style={[styles.chip, { borderColor: surface.fieldBorder }]}
            onPress={() => {
              haptics.light();
              onAdd(name);
            }}
            accessibilityRole="button"
            accessibilityLabel={`Add ${name}`}
          >
            <PlusIcon color={surface.text} size={layout.icon.small} />
            <NestledText variant="chip">{name}</NestledText>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: layout.gap.together,
  },
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: layout.betweenChips,
  },
  chip: {
    minHeight: layout.control.small,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xsmall + spacing.xxsmall,
    paddingHorizontal: spacing.medium + spacing.xxsmall,
    borderWidth: layout.border.medium,
    borderRadius: radius.pill,
  },
});
