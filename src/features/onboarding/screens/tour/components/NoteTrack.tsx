import React from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { ReelLoader } from '@/library/design/components/feedback/ReelLoader';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors, surfaceColors } from '@/library/design/theme/colors';

const TAPE_IMAGE = require('@assets/objects/tape.png');

const TAPE_WIDTH = 350;
const TAPE_HEIGHT = 222;
const REEL_SIZE = 44;
const REEL_TOP = 86;
const LEFT_REEL_LEFT = 89;
const RIGHT_REEL_LEFT = 218;
const NOTE_LEFT = 32;
const NOTE_TOP = 24;
const NOTE_WIDTH = 288;
const PLACEHOLDER = 'Tap to write';

interface NoteTrackProps {
  note: string;
  scale: number;
  onPress: () => void;
}

export function NoteTrack({ note, scale, onPress }: NoteTrackProps) {
  const hasNote = note.length > 0;

  return (
    <Pressable
      style={[styles.tape, { transform: [{ scale }] }]}
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={hasNote ? `Note on the tape: ${note}` : 'Write a note on the tape'}
    >
      <Image source={TAPE_IMAGE} style={styles.tape} />
      <View style={[styles.reel, { left: LEFT_REEL_LEFT }]}>
        <ReelLoader size={REEL_SIZE} spinning={hasNote} />
      </View>
      <View style={[styles.reel, { left: RIGHT_REEL_LEFT }]}>
        <ReelLoader size={REEL_SIZE} spinning={hasNote} />
      </View>
      <NestledText
        variant="handwriting"
        color={hasNote ? colors.label.text : surfaceColors.paper.muted}
        style={styles.note}
        numberOfLines={1}
        maxFontSizeMultiplier={1.2}
      >
        {hasNote ? note : PLACEHOLDER}
      </NestledText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  tape: {
    width: TAPE_WIDTH,
    height: TAPE_HEIGHT,
  },
  reel: {
    position: 'absolute',
    top: REEL_TOP,
  },
  note: {
    position: 'absolute',
    left: NOTE_LEFT,
    top: NOTE_TOP,
    width: NOTE_WIDTH,
  },
});
