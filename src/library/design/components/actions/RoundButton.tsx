import React from 'react';
import { StyleSheet } from 'react-native';

import { Touchable } from './Touchable';
import { RoundIcon, type RoundIconName } from '../../icons/RoundIcon';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';

export interface RoundButtonProps {
  icon: RoundIconName;
  accessibilityLabel: string;
  onPress: () => void;
  disabled?: boolean;
}

export function RoundButton({
  icon,
  accessibilityLabel,
  onPress,
  disabled = false,
}: RoundButtonProps) {
  const surface = useSurface();
  const color = disabled ? surface.line : surface.text;

  return (
    <Touchable
      style={styles.button}
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled }}
    >
      <RoundIcon
        name={icon}
        color={color}
        size={layout.header.backIcon}
        strokeWidth={layout.header.backIconStroke}
      />
    </Touchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexShrink: 0,
    width: layout.header.backWidth,
    height: layout.touchTarget.minimum,
    marginLeft: -layout.header.backPull,
    marginRight: -layout.header.backSpare,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
