import { useEffect, useRef } from 'react';

import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import {
  kitchenItemsQueryOptions,
  listItemsQueryOptions,
  masterItemNamesQueryOptions,
} from '@/features/groceries';
import { startBillDraft, typedFromPaise } from '@/features/money';
import { haptics } from '@/library/haptics/haptics';
import { throwPictureAway } from '@/library/picture/pictureClient';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { sounds } from '@/library/sound/sounds';
import { readTextInPicture } from '@/library/textReading/readTextInPicture';

import { HOME_ROUTES } from '../../domain/homeRoutes';
import { readReceipt, type KnownItems } from '../../domain/receipt';
import { startCheckingReceipt } from '../../state/receiptStore';

const SHORTEST_READING_MILLISECONDS = 1600;

function wait(milliseconds: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function linesOf(uri: string): Promise<string[]> {
  try {
    return await readTextInPicture(uri);
  } catch {
    return [];
  } finally {
    throwPictureAway(uri);
  }
}

export function useReadReceiptScreen() {
  const router = useRouter();
  const { uri, from } = useLocalSearchParams<{ uri?: string; from?: string }>();
  const { familyId } = useCurrentSession();
  const masterNames = useQuery(masterItemNamesQueryOptions()).data;
  const kitchenItems = useQuery(kitchenItemsQueryOptions(familyId)).data;
  const listItems = useQuery(listItemsQueryOptions(familyId)).data;
  const known = useRef<KnownItems>({ names: [], keptNames: [] });
  const hasStarted = useRef(false);

  useEffect(() => {
    known.current = {
      names: masterNames ?? [],
      keptNames: [
        ...(kitchenItems ?? []).map(item => item.name),
        ...(listItems ?? []).map(item => item.name),
      ],
    };
  }, [masterNames, kitchenItems, listItems]);

  useEffect(() => {
    if (hasStarted.current) return;
    hasStarted.current = true;
    haptics.light();
    sounds.print();

    const read = async () => {
      const [lines] = await Promise.all([
        uri ? linesOf(uri) : Promise.resolve([]),
        wait(SHORTEST_READING_MILLISECONDS),
      ]);
      const receipt = readReceipt(lines, known.current);

      if (!receipt) {
        haptics.error();
        router.replace(HOME_ROUTES.receiptFail);
        return;
      }
      startBillDraft({ title: receipt.whereFrom, typed: typedFromPaise(receipt.amountPaise) });
      startCheckingReceipt({
        boughtAt: from === 'photo' ? 'shop' : 'online',
        deliveryFeePaise: receipt.deliveryFeePaise,
        things: receipt.things,
      });
      haptics.success();
      router.replace(HOME_ROUTES.checkBill);
    };

    void read();
  }, [from, router, uri]);
}
