import { useState } from 'react';

import { useRouter } from 'expo-router';

import { useShopFinish } from '@/features/groceries';
import { halfOwedPaise, useLogShopBillMutation } from '@/features/money';
import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';

import { HOME_ROUTES } from '../../domain/homeRoutes';
import {
  boughtTitle,
  costInPaise,
  finishShop,
  stayingLine,
  tidyCostTyping,
} from '../../domain/shopCost';

export function useFinishShopScreen() {
  const router = useRouter();
  const { other } = useCurrentSession();
  const people = usePeople();
  const shopFinish = useShopFinish();
  const logShopBill = useLogShopBillMutation();
  const [cost, setCost] = useState('');
  const amountPaise = costInPaise(cost);
  const owedLine =
    other === null
      ? 'It goes in the month as yours.'
      : `${people.otherName} owes you ${formatMoney(halfOwedPaise(amountPaise))} for this.`;

  return {
    isLoading: shopFinish.isLoading,
    boughtCount: `${shopFinish.boughtNames.length}`,
    title: boughtTitle(shopFinish.boughtNames.length),
    stayingLine: stayingLine(shopFinish.stayingNames),
    cost,
    setCost: (text: string) => setCost(tidyCostTyping(text)),
    costLine: amountPaise > 0 ? owedLine : 'Leave it empty to skip.',
    goBack: () => router.back(),
    finish: () => {
      void finishShop({
        amountPaise,
        thingsBought: shopFinish.boughtNames.length,
        finishGroceries: shopFinish.finish,
        logBill: logShopBill.mutateAsync,
      }).catch(() => undefined);
      haptics.success();
      router.dismissTo(HOME_ROUTES.home);
      showToast.success({
        title: other === null ? 'Done' : `Done. ${people.otherName} can see it`,
        aboveTabBar: true,
        footerButtons: 1,
      });
    },
  };
}
