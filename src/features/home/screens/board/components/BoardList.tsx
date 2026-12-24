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
      <AddToListField label={addLabel} aboveTabBar />
      <Section>
        {rows.map(row => (
          <ListRow
            key={row.title}
            title={row.title}
            value={row.value}
            showsMore
            onPress={row.onPress}
          />
        ))}
      </Section>
    </Stack>
  );
}
