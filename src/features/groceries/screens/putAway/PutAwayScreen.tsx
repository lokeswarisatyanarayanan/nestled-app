import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { TickRow } from '@/library/design/components/rows/TickRow';

import { usePutAwayScreen } from './usePutAwayScreen';

export function PutAwayScreen() {
  const putAway = usePutAwayScreen();

  return (
    <Screen
      header={
        <ScreenHeader
          title="Back to plenty at home?"
          subtitle="Untick anything that did not make it."
          step="Step 1 of 2"
          back={{ label: 'Shop', onPress: putAway.goBack }}
        />
      }
      footer={<NestledButton label="Yes, update the kitchen" onPress={putAway.updateKitchen} />}
    >
      {putAway.rows.map(row => (
        <TickRow
          key={row.id}
          title={row.title}
          subtitle={row.subtitle}
          checked={row.isTicked}
          onToggle={row.toggle}
        />
      ))}
    </Screen>
  );
}
