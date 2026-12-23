import React from 'react';
import { Image, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';

import { ReelLoader } from '@/library/design/components/feedback/ReelLoader';
import { Face } from '@/library/design/components/foundation/Face';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { colors } from '@/library/design/theme/colors';
import { layout } from '@/library/design/theme/constants';
import { spacing } from '@/library/design/theme/spacing';
import { textVariants } from '@/library/design/theme/typography';

import { NOTE_MAXIMUM_LENGTH } from '../domain/note';

const TAPE_IMAGE = require('@assets/objects/tape.png');

const DESIGN_WIDTH = 350;
const DESIGN_HEIGHT = 222;
const DESIGN_REEL_SIZE = 44;
const DESIGN_REEL_TOP = 86;
const DESIGN_LEFT_REEL_LEFT = 89;
const DESIGN_RIGHT_REEL_LEFT = 218;
const DESIGN_LABEL_LEFT = 32;
const DESIGN_LABEL_TOP = 24;
const DESIGN_LABEL_WIDTH = 288;
const DESIGN_LABEL_HEIGHT = 51;

export interface TapeNoteAuthor {
  name: string;
  initial: string;
  faceTone: 'needsYou' | 'fine';
  when: string;
}

interface TapeNoteProps {
  text: string;
  author?: TapeNoteAuthor;
  onChangeText?: (text: string) => void;
  autoFocus?: boolean;
}

export function TapeNote({ text, author, onChangeText, autoFocus = false }: TapeNoteProps) {
  const { width: windowWidth } = useWindowDimensions();
  const width = Math.min(windowWidth - layout.screenPadding * 2, DESIGN_WIDTH * 1.3);
  const scale = width / DESIGN_WIDTH;
  const reelSize = DESIGN_REEL_SIZE * scale;
  const labelStyle = {
    left: DESIGN_LABEL_LEFT * scale,
    top: DESIGN_LABEL_TOP * scale,
    width: DESIGN_LABEL_WIDTH * scale,
    height: DESIGN_LABEL_HEIGHT * scale,
  };
  const handwriting = {
    fontSize: textVariants.handwriting.fontSize * scale,
    lineHeight: textVariants.handwriting.lineHeight * scale,
  };

  return (
    <View style={styles.container}>
      {author ? (
        <View style={styles.author}>
          <Face initial={author.initial} tone={author.faceTone} size="small" />
          <NestledText variant="caption">
            <NestledText variant="caption" fontWeight="600">
              {author.name}
            </NestledText>
            {`, ${author.when}`}
          </NestledText>
        </View>
      ) : null}
      <View style={{ width, height: DESIGN_HEIGHT * scale }}>
        <Image source={TAPE_IMAGE} style={{ width, height: DESIGN_HEIGHT * scale }} />
        <View
          style={[
            styles.reel,
            { top: DESIGN_REEL_TOP * scale, left: DESIGN_LEFT_REEL_LEFT * scale },
          ]}
        >
          <ReelLoader size={reelSize} spinning={Boolean(onChangeText)} />
        </View>
        <View
          style={[
            styles.reel,
            { top: DESIGN_REEL_TOP * scale, left: DESIGN_RIGHT_REEL_LEFT * scale },
          ]}
        >
          <ReelLoader size={reelSize} spinning={Boolean(onChangeText)} />
        </View>
        {onChangeText ? (
          <TextInput
            style={[styles.label, styles.input, labelStyle, handwriting]}
            value={text}
            onChangeText={onChangeText}
            maxLength={NOTE_MAXIMUM_LENGTH}
            multiline
            autoFocus={autoFocus}
            placeholder="Write on the label"
            placeholderTextColor={colors.disabledText}
            accessibilityLabel="Your note"
            allowFontScaling={false}
            submitBehavior="blurAndSubmit"
          />
        ) : (
          <View style={[styles.label, labelStyle]}>
            <NestledText
              variant="handwriting"
              color={colors.meaning.fine}
              style={handwriting}
              maxFontSizeMultiplier={1}
            >
              {text}
            </NestledText>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingTop: spacing.medium + spacing.xxsmall,
  },
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.small + 1,
    marginBottom: spacing.small + spacing.xxsmall,
  },
  reel: {
    position: 'absolute',
  },
  label: {
    position: 'absolute',
  },
  input: {
    padding: 0,
    fontFamily: textVariants.handwriting.fontFamily,
    color: colors.meaning.fine,
    textAlignVertical: 'top',
  },
});
