import React from 'react';
import { StyleSheet, View } from 'react-native';

import { useSurface } from '../../surface/useSurface';
import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { NestledText } from '../foundation/NestledText';

export type LevelPillTone = 'fine' | 'low' | 'out';

export interface LevelPillProps {
  label: string;
  tone: LevelPillTone;
}

export function LevelPill({ label, tone }: LevelPillProps) {
  const surface = useSurface();
  const tones: Record<LevelPillTone, { background: string; border: string; text: string }> = {
    fine: { background: 'transparent', border: surface.fieldBorder, text: surface.text },
    low: {
      background: colors.meaning.needsYouSoft,
      border: colors.meaning.needsYouSoft,
      text: colors.meaning.fine,
    },
    out: {
      background: colors.meaning.needsYou,
      border: colors.meaning.needsYou,
      text: colors.meaning.onNeedsYou,
    },
  };
  const chosen = tones[tone];

  return (
    <View
      testID={`level-pill-${tone}`}
      style={[styles.pill, { backgroundColor: chosen.background, borderColor: chosen.border }]}
    >
      <NestledText variant="levelButton" color={chosen.text} numberOfLines={1}>
        {label}
      </NestledText>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    minWidth: layout.levelButton.width,
    minHeight: layout.levelButton.height,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: layout.border.thin,
    borderRadius: radius.pill,
  },
});
