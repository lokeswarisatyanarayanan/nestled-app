import React from 'react';

import { Section } from '@/library/design/components/foundation/Section';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { EarlierNoteRow } from '../notesView';

interface EarlierNotesProps {
  rows: EarlierNoteRow[];
  onOpen: (noteId: string) => void;
}

export function EarlierNotes({ rows, onOpen }: EarlierNotesProps) {
  if (rows.length === 0) return null;

  return (
    <Section title="Earlier">
      {rows.map(row => (
        <ListRow
          key={row.key}
          title={row.text}
          subtitle={row.subtitle}
          face={row.face}
          size="tall"
          showsMore={row.canChange}
          onPress={row.canChange ? () => onOpen(row.key) : undefined}
        />
      ))}
    </Section>
  );
}
