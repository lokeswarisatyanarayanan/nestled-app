import React from 'react';
import { StyleSheet, View } from 'react-native';

import { TapeNote, type Note, type TapeNoteAuthor } from '@/features/notes';
import { ButtonRow } from '@/library/design/components/actions/ButtonRow';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { useSurface } from '@/library/design/surface/useSurface';
import { spacing } from '@/library/design/theme/spacing';

import type { BoardNoteAction } from '../useBoardNote';

interface BoardNoteProps {
  note: Note | null;
  author?: TapeNoteAuthor;
  actions: BoardNoteAction[];
  isAlone: boolean;
}

export function BoardNote({ note, author, actions, isAlone }: BoardNoteProps) {
  const surface = useSurface();

  if (!note && isAlone) {
    return (
      <NestledText variant="note" color={surface.muted} style={styles.paragraph}>
        Leave a note and the other person will see it first when they join.
      </NestledText>
    );
  }

  if (!note) {
    return <MessageBox title="No note on the board" text="Leave one for whoever is home next." />;
  }

  return (
    <>
      <TapeNote text={note.text} author={author} />
      {actions.length > 0 ? (
        <View style={styles.actions}>
          <ButtonRow>
            {actions.map(action => (
              <NestledButton
                key={action.label}
                label={action.label}
                variant={action.variant}
                size="medium"
                onPress={action.onPress}
              />
            ))}
          </ButtonRow>
        </View>
      ) : null}
    </>
  );
}

const styles = StyleSheet.create({
  paragraph: {
    marginTop: spacing.medium + spacing.xxsmall,
  },
  actions: {
    marginTop: spacing.medium,
  },
});
