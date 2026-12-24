import React from 'react';

import { Page } from '@/library/design/components/foundation/Page';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useDevelopmentPanelScreen } from './useDevelopmentPanelScreen';

export function DevelopmentPanelScreen() {
  const panel = useDevelopmentPanelScreen();

  return (
    <Page
      header={<ScreenHeader title="Development" back={{ label: 'Back', onPress: panel.goBack }} />}
    >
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
    </Page>
  );
}
