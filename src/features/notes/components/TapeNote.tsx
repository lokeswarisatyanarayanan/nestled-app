import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { CassetteTape } from '@/library/design/components/boxes/CassetteTape';
import { Face, type FaceTone } from '@/library/design/components/foundation/Face';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Stack } from '@/library/design/components/foundation/Stack';
import { useSurface } from '@/library/design/surface/useSurface';
import { layout } from '@/library/design/theme/constants';

import { NOTE_MAXIMUM_LENGTH } from '../domain/note';

export interface TapeNoteAuthor {
  name: string;
  initial?: string;
  faceTone?: FaceTone;
  when?: string;
}

export interface TapeNoteSpeaking {
  line?: string;
  under?: string;
}

export interface TapeNoteAction {
  label: string;
  accessibilityLabel: string;
  onPress: () => void;
}

interface TapeNoteProps {
  text: string;
  speaking?: TapeNoteSpeaking;
  author?: TapeNoteAuthor;
  authorAction?: TapeNoteAction;
  placeholder?: string;
  onChangeText?: (text: string) => void;
  autoFocus?: boolean;
  emptyText?: string;
  onPress?: () => void;
  pressLabel?: string;
}

export function TapeNote({
  text,
  speaking,
  author,
  authorAction,
  placeholder = 'Write on the label',
  onChangeText,
  autoFocus = false,
  emptyText = 'Say something?',
  onPress,
  pressLabel,
}: TapeNoteProps) {
  const surface = useSurface();

  return (
    <Stack gap="none">
      {speaking ? (
        <View style={styles.speaking}>
          {speaking.line ? (
            <NestledText variant="title" numberOfLines={2} adjustsFontSizeToFit>
              {speaking.line}
            </NestledText>
          ) : null}
          {speaking.under ? (
            <NestledText variant="body" color={surface.muted}>
              {speaking.under}
            </NestledText>
          ) : null}
        </View>
      ) : null}
      {author ? (
        <View style={styles.author}>
          {author.initial ? (
            <Face initial={author.initial} tone={author.faceTone ?? 'ink'} size="small" />
          ) : null}
          <NestledText variant="body" style={styles.authorName}>
            <NestledText variant="bodyStrong">{author.name}</NestledText>
            {author.when ? `, ${author.when}` : ''}
          </NestledText>
          {authorAction ? (
            <Pressable
              style={styles.authorAction}
              onPress={authorAction.onPress}
              accessibilityRole="button"
              accessibilityLabel={authorAction.accessibilityLabel}
            >
              <NestledText variant="sectionWord">{authorAction.label}</NestledText>
            </Pressable>
          ) : null}
        </View>
      ) : null}
      <CassetteTape
        text={text}
        placeholder={onChangeText ? placeholder : emptyText}
        onChangeText={onChangeText}
        maximumLength={NOTE_MAXIMUM_LENGTH}
        autoFocus={autoFocus}
        spinning={Boolean(onChangeText)}
        onPress={onPress}
        accessibilityLabel={onChangeText ? 'Your note' : pressLabel}
      />
    </Stack>
  );
}

const styles = StyleSheet.create({
  author: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: layout.gap.together,
    paddingBottom: layout.gap.together,
  },
  speaking: {
    paddingBottom: layout.gap.nextToEachOther,
  },
  authorName: {
    flex: 1,
  },
  authorAction: {
    minHeight: layout.control.small,
    justifyContent: 'center',
    minWidth: layout.touchTarget.minimum,
    alignItems: 'flex-end',
  },
});
