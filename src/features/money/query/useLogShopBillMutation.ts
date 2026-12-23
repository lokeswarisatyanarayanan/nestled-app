import { useMutation } from '@tanstack/react-query';

import { createDocumentId } from '@/library/database/createDocumentId';
import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { moneyEntriesRepository } from '../data/moneyEntriesRepository';
import { shopBillFor } from '../domain/shopBill';

interface ShopBillRequest {
  amountPaise: number;
  thingsBought: number;
}

export function useLogShopBillMutation() {
  const { familyId, userId, other } = useCurrentSession();

  return useMutation({
    mutationFn: ({ amountPaise, thingsBought }: ShopBillRequest) =>
      moneyEntriesRepository.saveEntry(
        shopBillFor({
          entryId: createDocumentId(),
          familyId,
          paidById: userId,
          amountPaise,
          thingsBought,
          isShared: other !== null,
        }),
      ),
    onError: () => showToast.error({ title: 'Could not log the cost. Try again.' }),
  });
}
