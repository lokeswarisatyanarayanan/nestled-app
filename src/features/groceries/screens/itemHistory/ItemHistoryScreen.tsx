import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useItemHistoryScreen } from './useItemHistoryScreen';
import { QuietNote } from '../../components/QuietNote';

export function ItemHistoryScreen() {
  const history = useItemHistoryScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title={history.title}
          subtitle="What has happened to it."
          back={{ label: 'List', onPress: history.goBack }}
        />
      }
      footer={
        history.isOnList ? (
          <NestledButton
            label="Take it off the list"
            variant="danger"
            onPress={history.takeOffList}
          />
        ) : undefined
      }
    >
      {history.rows.length === 0 ? <QuietNote text="Nothing has happened to it yet." /> : null}
      {history.rows.map(row => (
        <ListRow
          key={row.key}
          title={row.title}
          subtitle={row.subtitle}
          size="compact"
          face={row.person ? { initial: row.person.initial, tone: row.person.faceTone } : undefined}
        />
      ))}
    </Screen>
  );
}
