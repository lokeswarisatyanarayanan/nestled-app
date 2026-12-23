import React from 'react';
import { Image, Pressable, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';

import { colors } from '../../theme/colors';
import { layout } from '../../theme/constants';
import { headroomFor, textVariants } from '../../theme/typography';
import { ReelLoader } from '../feedback/ReelLoader';
import { NestledText } from '../foundation/NestledText';

const TAPE_IMAGE = require('@assets/objects/tape.png');

const TAPE = layout.tape;

export interface CassetteTapeProps {
  text: string;
  placeholder?: string;
  onChangeText?: (text: string) => void;
  maximumLength?: number;
  autoFocus?: boolean;
  spinning?: boolean;
  showsBand?: boolean;
  onPress?: () => void;
  accessibilityLabel?: string;
}

export function CassetteTape({
  text,
  placeholder = '',
  onChangeText,
  maximumLength,
  autoFocus = false,
  spinning = false,
  showsBand = true,
  onPress,
  accessibilityLabel,
}: CassetteTapeProps) {
  const { width: windowWidth } = useWindowDimensions();
  const width = Math.min(
    windowWidth - layout.screenPadding * 2,
    TAPE.width * layout.tapeLargestScale,
  );
  const scale = width / TAPE.width;
  const height = TAPE.height * scale;
  const reelSize = TAPE.reelSize * scale;
  const hasText = text.length > 0;
  const shownText = hasText ? text : placeholder;
  const noteVariant = shownText.length >= TAPE.longNoteFrom ? 'tapeNoteLong' : 'tapeNote';
  const labelStyle = {
    left: TAPE.label.left * scale,
    top: TAPE.label.top * scale,
    width: TAPE.label.width * scale,
    height: TAPE.label.height * scale,
    paddingHorizontal: TAPE.label.sidePadding * scale,
  };
  const noteStyle = {
    fontSize: textVariants[noteVariant].fontSize * scale,
    lineHeight: textVariants[noteVariant].lineHeight * scale,
  };
  const writingHeadroom = headroomFor(
    textVariants.tapeNoteWriting.fontFamily,
    textVariants.tapeNoteWriting.fontSize * scale,
    textVariants.tapeNoteWriting.lineHeight * scale,
  );
  const writingStyle = {
    left: layout.tapeWriting.left * scale,
    top: layout.tapeWriting.top * scale - writingHeadroom,
    width: layout.tapeWriting.width * scale,
    height: layout.tapeWriting.height * scale + writingHeadroom,
    paddingTop: writingHeadroom,
    fontSize: textVariants.tapeNoteWriting.fontSize * scale,
    lineHeight: textVariants.tapeNoteWriting.lineHeight * scale,
  };

  return (
    <View style={[styles.bleed, showsBand && styles.bleedWithBand]}>
      {showsBand ? (
        <View style={[styles.band, { top: layout.redBand.startsFromTopOfTape * scale }]} />
      ) : null}
      <Pressable
        style={{ width, height }}
        onPress={onPress}
        disabled={!onPress}
        accessible={Boolean(onPress)}
        accessibilityRole={onPress ? 'button' : undefined}
        accessibilityLabel={accessibilityLabel}
      >
        <Image source={TAPE_IMAGE} style={{ width, height }} />
        <View style={[styles.part, { top: TAPE.reelTop * scale, left: TAPE.reelLeft[0] * scale }]}>
          <ReelLoader size={reelSize} spinning={spinning} />
        </View>
        <View style={[styles.part, { top: TAPE.reelTop * scale, left: TAPE.reelLeft[1] * scale }]}>
          <ReelLoader size={reelSize} spinning={spinning} />
        </View>
        {onChangeText ? (
          <TextInput
            style={[styles.part, styles.input, writingStyle]}
            value={text}
            onChangeText={onChangeText}
            maxLength={maximumLength}
            multiline
            autoFocus={autoFocus}
            placeholder={placeholder}
            placeholderTextColor={colors.disabledText}
            accessibilityLabel={accessibilityLabel ?? placeholder}
            allowFontScaling={false}
            submitBehavior="blurAndSubmit"
          />
        ) : (
          <View style={[styles.part, styles.label, labelStyle]}>
            <NestledText
              variant={noteVariant}
              color={colors.label.text}
              style={noteStyle}
              numberOfLines={3}
            >
              {shownText}
            </NestledText>
          </View>
        )}
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  bleed: {
    marginHorizontal: -layout.screenPadding,
    paddingHorizontal: layout.screenPadding,
  },
  bleedWithBand: {
    paddingBottom: layout.redBand.endsBelowTape,
  },
  band: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: colors.meaning.needsYou,
  },
  part: {
    position: 'absolute',
  },
  label: {
    justifyContent: 'center',
  },
  input: {
    padding: 0,
    fontFamily: textVariants.tapeNoteWriting.fontFamily,
    color: colors.label.text,
    textAlignVertical: 'top',
  },
});
