import { useRouter } from 'expo-router';

import { useRestock } from '@/features/groceries';
import { useBillFromReceipt } from '@/features/money';

import { HOME_ROUTES } from '../../domain/homeRoutes';
import {
  countedNamesOf,
  feeToSave,
  savedWordsFor,
  withThingToggled,
  type BoughtAt,
} from '../../domain/receipt';
import { changeReceipt, useReceiptStore } from '../../state/receiptStore';

const HOW_BOUGHT: { key: BoughtAt; label: string }[] = [
  { key: 'online', label: 'Online' },
  { key: 'shop', label: 'In a shop' },
];

export function useCheckBillScreen() {
  const router = useRouter();
  const bill = useBillFromReceipt();
  const receipt = useReceiptStore();
  const restock = useRestock();

  const save = () => {
    const counted = countedNamesOf(receipt.things);
    const wasSaved = bill.save({
      boughtAt: receipt.boughtAt,
      deliveryFeePaise: feeToSave(receipt.boughtAt, receipt.deliveryFeePaise),
      savedWords: savedWordsFor(counted.length),
    });
    if (wasSaved) restock(counted);
  };

  return {
    whereFrom: bill.whereFrom,
    setWhereFrom: bill.setWhereFrom,
    paidText: bill.paidText,
    setPaidText: bill.setPaidText,
    paidError: bill.paidError,
    howBought: [
      {
        name: 'How you bought it',
        items: HOW_BOUGHT.map(how => ({ ...how, selected: receipt.boughtAt === how.key })),
      },
    ],
    chooseHowBought: (key: string) =>
      changeReceipt({ boughtAt: key === 'online' ? 'online' : 'shop' }),
    things: receipt.things.map(thing => ({
      ...thing,
      toggle: () =>
        changeReceipt({
          things: withThingToggled(useReceiptStore.getState().things, thing.name),
        }),
    })),
    splitValue: bill.splitValue,
    openSplit: bill.openSplit,
    save,
    cancel: () => router.dismissTo(HOME_ROUTES.moneyTab),
  };
}
