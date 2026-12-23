import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { haptics } from '@/library/haptics/haptics';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { NestledText } from '../foundation/NestledText';

export interface HeaderButtonProps {
  label: string;
  onPress: () => void;
}

export function HeaderButton({ label, onPress }: HeaderButtonProps) {
  const surface = useSurface();

  return (
    <Pressable
      style={[styles.button, { backgroundColor: surface.text }]}
      onPress={() => {
        haptics.light();
        onPress();
      }}
      accessibilityRole="button"
      accessibilityLabel={label}
    >
      <NestledText variant="buttonMedium" color={surface.onText} numberOfLines={1}>
        {label}
      </NestledText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    flexShrink: 0,
    minHeight: layout.header.homeButton,
    paddingHorizontal: layout.screenPadding,
    borderRadius: radius.messageUndo,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
