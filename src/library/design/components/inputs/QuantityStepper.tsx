import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { haptics } from '@/library/haptics/haptics';
import { sounds } from '@/library/sound/sounds';

import { RollingText } from './RollingText';
import { PlusIcon } from '../../icons/PlusIcon';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

const KEY_IMAGE = require('@assets/objects/key.png');

const VALUE_MINIMUM_WIDTH = 84;
const ICON_SIZE = 22;

export interface QuantityStepperProps {
  label: string;
  valueText: string;
  value: number;
  canGoLower: boolean;
  onLess: () => void;
  onMore: () => void;
}

export function QuantityStepper({
  label,
  valueText,
  value,
  canGoLower,
  onLess,
  onMore,
}: QuantityStepperProps) {
  const press = (action: () => void) => () => {
    haptics.medium();
    sounds.chrome();
    action();
  };

  return (
    <View style={styles.row} accessibilityRole="adjustable" accessibilityLabel={label}>
      <NestledText variant="rowTitleRegular" style={styles.label}>
        {label}
      </NestledText>
      <Pressable
        style={[styles.key, !canGoLower && styles.keyOff]}
        onPress={press(onLess)}
        disabled={!canGoLower}
        accessibilityRole="button"
        accessibilityLabel="One less"
        accessibilityState={{ disabled: !canGoLower }}
      >
        <Image source={KEY_IMAGE} style={styles.keyImage} />
        <PlusIcon color={colors.keypad.keyText} size={ICON_SIZE} minus />
      </Pressable>
      <RollingText text={valueText} order={value} variant="stepperValue" style={styles.value} />
      <Pressable
        style={styles.key}
        onPress={press(onMore)}
        accessibilityRole="button"
        accessibilityLabel="One more"
      >
        <Image source={KEY_IMAGE} style={styles.keyImage} />
        <PlusIcon color={colors.keypad.keyText} size={ICON_SIZE} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium,
    paddingVertical: spacing.large,
  },
  label: {
    flex: 1,
  },
  value: {
    minWidth: VALUE_MINIMUM_WIDTH,
  },
  key: {
    width: layout.control.stepperKey,
    height: layout.control.stepperKey,
    alignItems: 'center',
    justifyContent: 'center',
  },
  keyOff: {
    opacity: layout.opacity.side,
  },
  keyImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: layout.control.stepperKey,
    height: layout.control.stepperKey,
  },
});
