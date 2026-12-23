import React from 'react';
import { View } from 'react-native';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { Stack } from '@/library/design/components/foundation/Stack';
import { ListRow } from '@/library/design/components/rows/ListRow';
import { useSurface } from '@/library/design/surface/useSurface';

import type { ListScreenGroup, ListScreenRow } from '../useListScreen';

interface ListItemRowsProps {
  groups: ListScreenGroup[];
  trolleyRows: ListScreenRow[];
}

export function ListItemRows({ groups, trolleyRows }: ListItemRowsProps) {
  const surface = useSurface();

  return (
    <Stack gap="differentParts">
      {groups.length > 0 ? (
        <Stack gap="nextToEachOther">
          {groups.map(group => (
            <View key={group.heading ?? 'everything'}>
              {group.heading ? (
                <NestledText variant="subheading" color={surface.muted}>
                  {group.heading}
                </NestledText>
              ) : null}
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
            </View>
          ))}
        </Stack>
      ) : null}
      {trolleyRows.length > 0 ? (
        <View>
          <SectionHeading text="In the trolley" />
          {trolleyRows.map(row => (
            <ListRow
              key={row.id}
              title={row.title}
              value={row.value || undefined}
              size="compact"
              struck
            />
          ))}
        </View>
      ) : null}
    </Stack>
  );
}
