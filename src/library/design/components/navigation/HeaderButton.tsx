import React from 'react';
import { StyleSheet } from 'react-native';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { Touchable } from '../actions/Touchable';
import { NestledText } from '../foundation/NestledText';

export interface HeaderButtonProps {
  label: string;
  onPress: () => void;
}

export function HeaderButton({ label, onPress }: HeaderButtonProps) {
  const surface = useSurface();

  return (
    <Touchable
      style={styles.button}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <NestledText variant="headerWord" color={surface.text} numberOfLines={1}>
        {label}
      </NestledText>
    </Touchable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexShrink: 0,
    minHeight: layout.touchTarget.minimum,
    minWidth: layout.touchTarget.minimum,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
});
