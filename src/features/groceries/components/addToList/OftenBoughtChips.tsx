import React from 'react';
import { StyleSheet, View } from 'react-native';

import { Touchable } from '@/library/design/components/actions/Touchable';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { PlusIcon } from '@/library/design/icons/PlusIcon';
import { useSurface } from '@/library/design/surface/useSurface';
import { layout } from '@/library/design/theme/constants';
import { radius } from '@/library/design/theme/radius';
import { spacing } from '@/library/design/theme/spacing';

interface OftenBoughtChipsProps {
  names: string[];
  onAdd: (name: string) => void;
}

export function OftenBoughtChips({ names, onAdd }: OftenBoughtChipsProps) {
  const surface = useSurface();

  if (names.length === 0) return null;

  return (
    <View style={styles.section}>
      <NestledText variant="heading">You often buy</NestledText>
      <View style={styles.chips}>
        {names.map(name => (
          <Touchable
            key={name}
            feel="chip"
            buzz={null}
            style={[styles.chip, { borderColor: surface.fieldBorder }]}
            onPress={() => onAdd(name)}
            accessibilityRole="button"
            accessibilityLabel={`Add ${name}`}
          >
            <PlusIcon color={surface.text} size={layout.icon.small} />
            <NestledText variant="chip">{name}</NestledText>
          </Touchable>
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
    minHeight: layout.control.chip,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    paddingHorizontal: spacing.large,
    borderWidth: layout.border.thin,
    borderRadius: radius.chip,
  },
});
