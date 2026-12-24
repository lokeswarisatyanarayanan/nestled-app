import React from 'react';

import { Section } from '@/library/design/components/foundation/Section';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { ListScreenGroup, ListScreenRow } from '../useListScreen';

interface ListItemRowsProps {
  groups: ListScreenGroup[];
  trolleyRows: ListScreenRow[];
}

export function ListItemRows({ groups, trolleyRows }: ListItemRowsProps) {
  return (
    <Stack gap="differentParts">
      {groups.length > 0 ? (
        <Stack gap="differentParts">
          {groups.map(group => (
            <Section key={group.heading ?? 'everything'} title={group.heading ?? undefined}>
              {group.rows.map(row => (
                <ListRow
                  key={row.id}
                  title={row.title}
                  value={row.value || undefined}
                  subtitle={row.subtitle || undefined}
                  subtitleTone={row.needsYou ? 'needsYou' : 'muted'}
                  showsMore
                  onPress={row.onPress}
                />
              ))}
            </Section>
          ))}
        </Stack>
      ) : null}
      {trolleyRows.length > 0 ? (
        <Section title="In the trolley">
          {trolleyRows.map(row => (
            <ListRow
              key={row.id}
              title={row.title}
              value={row.value || undefined}
              size="compact"
              struck
            />
          ))}
        </Section>
      ) : null}
    </Stack>
  );
}
