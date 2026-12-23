import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Stack } from '@/library/design/components/foundation/Stack';

import { ListCouldNotLoad } from './ListCouldNotLoad';
import { ListEmpty } from './ListEmpty';
import { ListItemRows } from './ListItemRows';
import type { useListScreen } from '../useListScreen';

interface ListBodyProps {
  list: ReturnType<typeof useListScreen>;
  children: React.ReactNode;
}

export function ListBody({ list, children }: ListBodyProps) {
  if (list.isTyping) return <>{children}</>;

  if (list.hasFailed) {
    return <ListCouldNotLoad onTryAgain={list.tryAgain}>{children}</ListCouldNotLoad>;
  }

  if (list.isEmpty) {
    return (
      <Stack gap="differentParts">
        {children}
        <ListEmpty onCheckKitchen={list.openKitchen} />
      </Stack>
    );
  }

  const rows = <ListItemRows groups={list.groups} trolleyRows={list.trolleyRows} />;

  return (
    <Stack gap="nextToEachOther">
      {list.shoppingNotice ? (
        <Stack gap="differentParts">
          {children}
          <Stack gap="together">
            <MessageBox tone="ink" title={list.shoppingNotice} />
            {rows}
          </Stack>
        </Stack>
      ) : (
        <Stack gap="together">
          {children}
          {rows}
        </Stack>
      )}
      {list.showsSend ? (
        <NestledButton
          label="Send on WhatsApp"
          variant="outlined"
          size="medium"
          onPress={list.sendList}
        />
      ) : null}
    </Stack>
  );
}
