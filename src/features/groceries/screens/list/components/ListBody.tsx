import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Stack } from '@/library/design/components/foundation/Stack';

import { ListEmpty } from './ListEmpty';
import { ListItemRows } from './ListItemRows';
import type { useListScreen } from '../useListScreen';

type List = ReturnType<typeof useListScreen>;

interface ListBodyProps {
  list: List;
  children: React.ReactNode;
}

function UnderTheField({ list }: { list: List }) {
  if (list.isTyping) return null;

  if (list.hasFailed) {
    return (
      <ErrorNote text="Could not load the list. Check your signal. You can still add something." />
    );
  }

  if (list.isEmpty) return <ListEmpty onCheckKitchen={list.openKitchen} />;

  const rows = <ListItemRows groups={list.groups} trolleyRows={list.trolleyRows} />;
  if (!list.shoppingNotice) return rows;

  return (
    <Stack gap="together">
      <MessageBox tone="ink" title={list.shoppingNotice} />
      {rows}
    </Stack>
  );
}

function UnderTheList({ list }: { list: List }) {
  if (list.isTyping) return null;

  if (list.hasFailed) {
    return (
      <NestledButton label="Try again" variant="outlined" size="medium" onPress={list.tryAgain} />
    );
  }

  if (list.isEmpty || !list.showsSend) return null;

  return (
    <NestledButton
      label="Send on WhatsApp"
      variant="outlined"
      size="medium"
      onPress={list.sendList}
    />
  );
}

export function ListBody({ list, children }: ListBodyProps) {
  const fieldStandsApart = !list.hasFailed && (list.isEmpty || Boolean(list.shoppingNotice));

  return (
    <Stack gap="nextToEachOther">
      <Stack gap={fieldStandsApart ? 'differentParts' : 'together'}>
        {children}
        <UnderTheField list={list} />
      </Stack>
      <UnderTheList list={list} />
    </Stack>
  );
}
