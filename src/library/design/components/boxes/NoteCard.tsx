import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { haptics } from '@/library/haptics/haptics';

import { useSurface } from '../../surface/useSurface';
import { layout } from '../../theme/constants';
import { radius } from '../../theme/radius';
import { spacing } from '../../theme/spacing';
import { Touchable } from '../actions/Touchable';
import { ReelLoader } from '../feedback/ReelLoader';
import { NestledText } from '../foundation/NestledText';

const TAPE_IMAGE = require('@assets/objects/tape.png');

export interface NoteCardProps {
  title: string;
  text: string;
  by: string;
  openLabel: string;
  onOpen: () => void;
  word: string;
  wordLabel: string;
  onWord: () => void;
}

export function NoteCard({
  title,
  text,
  by,
  openLabel,
  onOpen,
  word,
  wordLabel,
  onWord,
}: NoteCardProps) {
  const surface = useSurface();
  const tape = layout.smallTape;

  return (
    <View style={styles.section}>
      <NestledText variant="heading" style={styles.title}>
        {title}
      </NestledText>
      <View style={[styles.card, { backgroundColor: surface.card }]}>
        <Pressable
          style={({ pressed }) => [
            styles.note,
            pressed ? { backgroundColor: surface.pressed } : null,
          ]}
          onPress={() => {
            haptics.light();
            onOpen();
          }}
          accessibilityRole="button"
          accessibilityLabel={`${openLabel}. ${text}, ${by}`}
        >
          <View style={{ width: tape.width, height: tape.height }}>
            <Image source={TAPE_IMAGE} style={{ width: tape.width, height: tape.height }} />
            {tape.reelLeft.map(left => (
              <View key={left} style={[styles.reel, { left, top: tape.reelTop }]}>
                <ReelLoader size={tape.reelSize} spinning={false} />
              </View>
            ))}
          </View>
          <View style={styles.words}>
            <NestledText variant="noteOnHome" numberOfLines={2}>
              {text}
            </NestledText>
            <NestledText variant="caption" color={surface.muted} numberOfLines={1}>
              {by}
            </NestledText>
          </View>
        </Pressable>
        <Touchable
          style={styles.word}
          onPress={onWord}
          accessibilityRole="button"
          accessibilityLabel={wordLabel}
        >
          <NestledText variant="headerWord">{word}</NestledText>
        </Touchable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: layout.section.titleToCard,
  },
  title: {
    minHeight: layout.section.titleLine,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radius.card,
    overflow: 'hidden',
  },
  note: {
    flex: 1,
    minWidth: 0,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.medium + spacing.xxsmall,
    paddingVertical: spacing.medium,
    paddingLeft: spacing.medium + spacing.xxsmall,
  },
  reel: {
    position: 'absolute',
  },
  words: {
    flex: 1,
    minWidth: 0,
  },
  word: {
    minHeight: layout.smallTape.height,
    minWidth: layout.touchTarget.minimum,
    paddingHorizontal: spacing.medium + spacing.xxsmall,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
