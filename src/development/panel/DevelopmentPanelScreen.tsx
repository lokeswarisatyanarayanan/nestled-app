import React from 'react';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useDevelopmentPanelScreen } from './useDevelopmentPanelScreen';

export function DevelopmentPanelScreen() {
  const panel = useDevelopmentPanelScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="Development"
          titleSize="medium"
          back={{ label: 'Back', onPress: panel.goBack }}
        />
      }
    >
      {panel.note ? <NestledText variant="note">{panel.note}</NestledText> : null}
      {panel.rows.map(row => (
        <ListRow
          key={row.key}
          title={row.title}
          subtitle={row.subtitle}
          size="tall"
          showsMore
          onPress={row.onPress}
        />
      ))}
    </Screen>
  );
}
