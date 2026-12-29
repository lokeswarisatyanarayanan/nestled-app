import { activityDetailFor, activityTextFor, shopTitleFor } from './entryWording';
import type { NewMoneyEntry } from './moneyEntry';
import { GROCERIES_PART_NAME } from './monthPlan';
import { halfOwedPaise } from './split';

interface ShopBillInput {
  entryId: string;
  familyId: string;
  paidById: string;
  amountPaise: number;
  thingsBought: number;
  isShared: boolean;
}

export function shopBillFor({
  entryId,
  familyId,
  paidById,
  amountPaise,
  thingsBought,
  isShared,
}: ShopBillInput): NewMoneyEntry {
  const title = shopTitleFor(thingsBought);
  const owedPaise = isShared ? halfOwedPaise(amountPaise) : 0;

  return {
    entryId,
    familyId,
    title,
    amountPaise,
    paidById,
    owedPaise,
    part: GROCERIES_PART_NAME,
    activityText: activityTextFor(title),
    activityDetail: activityDetailFor(amountPaise, owedPaise),
  };
}
