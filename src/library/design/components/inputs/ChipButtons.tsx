import React from 'react';
import { StyleSheet, View } from 'react-native';

import { PlusIcon } from '../../icons/PlusIcon';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { Touchable } from '../actions/Touchable';
import { NestledText } from '../foundation/NestledText';

export interface ChipButton {
  key: string;
  label: string;
  accessibilityLabel?: string;
  onPress: () => void;
}

export interface ChipButtonsProps {
  title: string;
  chips: ChipButton[];
  showsPlus?: boolean;
}

export function ChipButtons({ title, chips, showsPlus = false }: ChipButtonsProps) {
  const surface = useSurface();

  if (chips.length === 0) return null;

  return (
    <View style={styles.section}>
      <NestledText variant="heading">{title}</NestledText>
      <View style={styles.chips}>
        {chips.map(chip => (
          <Touchable
            key={chip.key}
            feel="chip"
            buzz={null}
            style={[styles.chip, { borderColor: surface.fieldBorder }]}
            onPress={chip.onPress}
            accessibilityRole="button"
            accessibilityLabel={chip.accessibilityLabel ?? chip.label}
          >
            {showsPlus ? <PlusIcon color={surface.text} size={layout.icon.small} /> : null}
            <NestledText variant="chip">{chip.label}</NestledText>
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
    minWidth: layout.touchTarget.minimum,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small,
    paddingHorizontal: spacing.large,
    borderWidth: layout.border.thin,
    borderRadius: radius.chip,
  },
});
