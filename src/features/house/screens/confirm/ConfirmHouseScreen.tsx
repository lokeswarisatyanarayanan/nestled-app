import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { ChromeSkeletonList } from '@/library/design/components/feedback/ChromeSkeleton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Screen } from '@/library/design/components/foundation/Screen';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';

import { useConfirmHouseScreen } from './useConfirmHouseScreen';

const LOADING_SHAPES = [{ width: '100%' as const, height: 110, borderRadius: 12 }];

export function ConfirmHouseScreen() {
  const confirm = useConfirmHouseScreen();
  const canJoin = !confirm.isLoading && !confirm.errorText;

  return (
    <Screen
      header={
        <ScreenHeader
          title="Is this the right house?"
          back={{ label: 'Not my house', onPress: confirm.goBack }}
        />
      }
      footer={
        canJoin ? (
          <NestledButton
            label={`Yes, join ${confirm.houseName}`}
            loading={confirm.isJoining}
            onPress={confirm.joinHouse}
          />
        ) : null
      }
    >
      {confirm.isLoading ? <ChromeSkeletonList shapes={LOADING_SHAPES} /> : null}
      {confirm.errorText ? <ErrorNote text={confirm.errorText} /> : null}
      {canJoin ? (
        <MessageBox tone="soft" title={confirm.houseName} text={confirm.madeItText} />
      ) : null}
    </Screen>
  );
}
