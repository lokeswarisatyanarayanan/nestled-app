import React from 'react';
import { StyleSheet, View } from 'react-native';

import { CassetteTape } from '@/library/design/components/boxes/CassetteTape';

const PLACEHOLDER = 'Tap to write';

interface NoteTrackProps {
  note: string;
  onPress: () => void;
}

export function NoteTrack({ note, onPress }: NoteTrackProps) {
  const hasNote = note.length > 0;

  return (
    <View style={styles.track}>
      <CassetteTape
        text={note}
        placeholder={PLACEHOLDER}
        spinning={hasNote}
        showsSlash={false}
        onPress={onPress}
        accessibilityLabel={hasNote ? `Note on the tape: ${note}` : 'Write a note on the tape'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    alignSelf: 'stretch',
  },
});
