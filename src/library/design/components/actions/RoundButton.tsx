import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { haptics } from '@/library/haptics/haptics';

import { RoundIcon, type RoundIconName } from '../../icons/RoundIcon';
import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';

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
    <Pressable
      style={[styles.button, { borderColor: color }]}
      onPress={() => {
        haptics.light();
        onPress();
      }}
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
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexShrink: 0,
    width: layout.header.back,
    height: layout.header.back,
    borderWidth: layout.header.backLine,
    borderRadius: radius.back,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
