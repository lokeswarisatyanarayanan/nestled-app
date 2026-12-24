import { useRouter, type Href } from 'expo-router';

import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { billsToRepeat, typedFromPaise } from '../../domain/billDraft';
import { useMoneyQueries } from '../../query/useMoneyQueries';
import { startBillDraft } from '../../state/billDraftStore';

const BILL_ROUTE = '/bill' as Href;

export function useAddBillScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const money = useMoneyQueries(familyId);

  const typeIt = (start: { title?: string; typed?: string } = {}) => {
    startBillDraft(start);
    router.push(BILL_ROUTE);
  };

  return {
    typeIt: () => typeIt(),
    lastMonth: billsToRepeat(money.entries).map(bill => ({
      key: bill.title,
      title: bill.title,
      value: formatMoney(bill.amountPaise),
      onPress: () => typeIt({ title: bill.title, typed: typedFromPaise(bill.amountPaise) }),
    })),
    cancel: () => router.back(),
  };
}
