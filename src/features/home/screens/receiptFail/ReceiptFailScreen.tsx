import React from 'react';

import { useRouter } from 'expo-router';

import { startBillDraft } from '@/features/money';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { Sheet } from '@/library/design/components/foundation/Sheet';

import { HOME_ROUTES } from '../../domain/homeRoutes';

export function ReceiptFailScreen() {
  const router = useRouter();

  return (
    <Sheet
      title="Add a bill"
      onLeave={() => router.dismissTo(HOME_ROUTES.moneyTab)}
      mainButton={
        <>
          <NestledButton label="Try another picture" onPress={() => router.back()} />
          <NestledButton
            label="Type it myself"
            variant="outlined"
            onPress={() => {
              startBillDraft();
              router.replace(HOME_ROUTES.typeBill);
            }}
          />
        </>
      }
    >
      <MessageBox
        title="Could not find a total"
        text="Take the screenshot on the page that shows what you paid. For paper, lay it flat in good light."
      />
    </Sheet>
  );
}
