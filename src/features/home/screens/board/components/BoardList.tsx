import React from 'react';

import { AddToListField } from '@/features/groceries';
import { Section } from '@/library/design/components/foundation/Section';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { Board } from '../useBoardScreen';

interface BoardListProps {
  addLabel: Board['addLabel'];
  rows: Board['rows'];
}

export function BoardList({ addLabel, rows }: BoardListProps) {
  return (
    <Stack gap="together">
      <AddToListField label={addLabel} />
      <Section>
        {rows.map(row => (
          <ListRow
            key={row.title}
            title={row.title}
            subtitle={row.subtitle}
            value={row.value}
            glowKey={row.glowKey}
            onPress={row.onPress}
          />
        ))}
      </Section>
    </Stack>
  );
}
