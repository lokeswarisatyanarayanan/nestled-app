import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from './NestledText';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';

export type FaceTone = 'blush' | 'ink' | 'empty';

interface FaceProps {
  initial: string;
  tone: FaceTone;
  size?: keyof typeof layout.face;
  outlined?: boolean;
}

export function Face({ initial, tone, size = 'row', outlined = false }: FaceProps) {
  const surface = useSurface();
  const diameter = layout.face[size];
  const isEmpty = tone === 'empty';
  const inkOnInk = tone === 'ink' && surface.name === 'ink';
  const hasBorder = outlined || isEmpty || inkOnInk;
  const faceColors = isEmpty
    ? { background: colors.transparent, text: surface.text }
    : colors.face[tone];

  return (
    <View
      style={[
        styles.face,
        {
          width: diameter,
          height: diameter,
          borderRadius: diameter / 2,
          backgroundColor: faceColors.background,
        },
        hasBorder && { borderWidth: layout.border.medium, borderColor: surface.text },
        isEmpty && styles.empty,
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <NestledText variant={size === 'small' ? 'faceSmall' : 'face'} color={faceColors.text}>
        {isEmpty ? '' : initial}
      </NestledText>
    </View>
  );
}

const styles = StyleSheet.create({
  face: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  empty: {
    borderStyle: 'dashed',
  },
});
