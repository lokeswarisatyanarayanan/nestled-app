import React from 'react';
import { StyleSheet, View } from 'react-native';

import { NestledText } from './NestledText';
import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';

export type FaceTone = 'needsYou' | 'fine' | 'empty';

interface FaceProps {
  initial: string;
  tone: FaceTone;
  size?: keyof typeof layout.face;
  outlined?: boolean;
}

export function Face({ initial, tone, size = 'row', outlined = false }: FaceProps) {
  const surface = useSurface();
  const diameter = layout.face[size];
  const hasBorder = outlined || tone === 'empty';

  return (
    <View
      style={[
        styles.face,
        { width: diameter, height: diameter, borderRadius: diameter / 2 },
        tone === 'needsYou' && styles.needsYou,
        tone === 'fine' && { backgroundColor: surface.text },
        hasBorder && { borderWidth: layout.border.medium, borderColor: surface.text },
        tone === 'empty' && styles.empty,
      ]}
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <NestledText
        variant="face"
        color={tone === 'needsYou' ? colors.meaning.onNeedsYou : surface.onText}
      >
        {tone === 'empty' ? '' : initial}
      </NestledText>
    </View>
  );
}

const styles = StyleSheet.create({
  face: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  needsYou: {
    backgroundColor: colors.meaning.needsYou,
  },
  empty: {
    borderStyle: 'dashed',
  },
});
