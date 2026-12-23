import React from 'react';
import { StyleSheet, View } from 'react-native';

import { SurfaceProvider } from '../../surface/SurfaceProvider';
import { useSurface } from '../../surface/useSurface';
import { colors, type SurfaceName } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { NestledText } from '../foundation/NestledText';

export type MessageBoxTone =
  'outline' | 'soft' | 'goodToKnow' | 'ink' | 'needsYou' | 'needsYouOutline';

interface ToneColors {
  background: string;
  border: string;
  text: string;
  surface: SurfaceName;
}

const TONES: Record<MessageBoxTone, ToneColors> = {
  outline: {
    background: colors.transparent,
    border: colors.meaning.fine,
    text: colors.meaning.fine,
    surface: 'paper',
  },
  soft: {
    background: colors.meaning.fineSoft,
    border: colors.meaning.fine,
    text: colors.meaning.fine,
    surface: 'paper',
  },
  goodToKnow: {
    background: colors.meaning.fineSoft,
    border: colors.meaning.fineSoft,
    text: colors.meaning.fine,
    surface: 'paper',
  },
  ink: {
    background: colors.meaning.fine,
    border: colors.meaning.fine,
    text: colors.meaning.onFine,
    surface: 'ink',
  },
  needsYou: {
    background: colors.meaning.needsYou,
    border: colors.meaning.needsYou,
    text: colors.meaning.onNeedsYou,
    surface: 'ink',
  },
  needsYouOutline: {
    background: colors.transparent,
    border: colors.meaning.needsYou,
    text: colors.meaning.needsYou,
    surface: 'paper',
  },
};

export interface MessageBoxProps {
  title: string;
  number?: string;
  text?: string;
  tone?: MessageBoxTone;
  stamp?: React.ReactNode;
  children?: React.ReactNode;
}

export function MessageBox({
  title,
  number,
  text,
  tone = 'outline',
  stamp,
  children,
}: MessageBoxProps) {
  const surface = useSurface();
  const followsSurface = tone === 'outline' || (tone === 'ink' && surface.name === 'ink');
  const toneColors = followsSurface
    ? { ...TONES[tone], border: surface.text, text: surface.text, surface: surface.name }
    : TONES[tone];

  return (
    <View
      style={[
        styles.box,
        { backgroundColor: toneColors.background, borderColor: toneColors.border },
      ]}
    >
      {stamp ? <View style={styles.stamp}>{stamp}</View> : null}
      <NestledText variant="boxTitle" color={toneColors.text}>
        {title}
      </NestledText>
      {number ? (
        <NestledText variant="boxNumber" color={toneColors.text}>
          {number}
        </NestledText>
      ) : null}
      {text ? (
        <NestledText variant="note" color={toneColors.text} style={styles.text}>
          {text}
        </NestledText>
      ) : null}
      {children ? (
        <SurfaceProvider surface={toneColors.surface}>
          <View style={styles.actions}>{children}</View>
        </SurfaceProvider>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: {
    borderWidth: layout.border.medium,
    borderRadius: radius.medium,
    padding: layout.boxPadding,
  },
  stamp: {
    position: 'absolute',
    top: spacing.small,
    right: spacing.medium,
  },
  text: {
    marginTop: spacing.xsmall + 1,
  },
  actions: {
    marginTop: layout.gap.nextToEachOther,
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: layout.betweenButtons,
  },
});
