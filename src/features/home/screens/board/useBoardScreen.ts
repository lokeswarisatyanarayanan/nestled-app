import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { facesForHouse, houseMembersQueryOptions, houseQueryOptions } from '@/features/house';
import { userOwesIn } from '@/features/money';
import { formatMoney } from '@/library/money/formatMoney';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { usePeople } from '@/library/session/usePeople';
import { greetingWordAt } from '@/library/time/greeting';

import { useBoardGlance } from './useBoardGlance';
import { useBoardNote } from './useBoardNote';
import { HOME_ROUTES } from '../../domain/homeRoutes';
import {
  addFieldLabel,
  boardSections,
  homeTitleFor,
  kitchenLineFor,
  owesRowFor,
  SETUP_ROW_WORDS,
  setupStepsLeft,
  settleToAnswerTitle,
  shopperLineFor,
  spentLineFor,
  toGetRowFor,
} from '../../domain/homeRows';

export function useBoardScreen() {
  const router = useRouter();
  const { familyId, other } = useCurrentSession();
  const people = usePeople();
  const houseQuery = useQuery(houseQueryOptions(familyId));
  const membersQuery = useQuery(houseMembersQueryOptions(familyId));
  const house = houseQuery.data ?? null;
  const budgetPaise = house?.monthlyBudgetPaise ?? 0;
  const glance = useBoardGlance(budgetPaise);
  const note = useBoardNote();
  const settlement = glance.settlementToAnswer;
  const setupSteps = setupStepsLeft({
    hasMonthPlan: budgetPaise > 0,
    kitchenHasItems: glance.kitchenHasItems,
  });
  const setupRoutes = { month: HOME_ROUTES.month, kitchen: HOME_ROUTES.kitchen };

  return {
    title: homeTitleFor(greetingWordAt(new Date()), people.me.name),
    subtitle: shopperLineFor(glance.shopperName),
    faces: house ? facesForHouse(house, membersQuery.data ?? []) : [],
    isLoading: glance.isLoading || note.isLoading,
    hasFailed: glance.hasFailed || note.hasFailed,
    tryAgain: () => {
      glance.tryAgain();
      note.tryAgain();
    },
    sections: boardSections({
      isAlone: other === null,
      settleIsWaiting: settlement !== null,
      hasSetupLeft: setupSteps.length > 0,
    }),
    solo: {
      text: `${people.otherName} has not joined yet. The code is ${house?.code ?? ''}.`,
      sendAgain: () => router.push(HOME_ROUTES.invite),
    },
    settle: {
      title: settlement
        ? settleToAnswerTitle({
            askerName: people.nameOf(settlement.askedById),
            askerOwes: userOwesIn(settlement, settlement.askedById),
            amount: formatMoney(settlement.amountPaise),
          })
        : '',
      open: () => router.push(HOME_ROUTES.settle),
    },
    note,
    addLabel: addFieldLabel(glance.shopperName),
    setupRows: setupSteps.map(step => ({
      ...SETUP_ROW_WORDS[step],
      onPress: () => router.push(setupRoutes[step]),
    })),
    toGet: {
      ...toGetRowFor(glance.namesToGet),
      glowKey: glance.timesAdded || null,
      onPress: () => router.push(HOME_ROUTES.list),
    },
    kitchen: {
      title: 'Kitchen',
      subtitle: kitchenLineFor({ outNames: glance.outNames, lowCount: glance.lowCount }),
      onPress: () => router.push(HOME_ROUTES.kitchen),
    },
    owes: {
      ...owesRowFor(glance.balance.direction, glance.balance.amountPaise, people.otherName),
      onPress: () => router.push(HOME_ROUTES.money),
    },
    spent: {
      title: 'Spent this month',
      subtitle: spentLineFor(glance.spend.totalPaise, glance.spend.budgetPaise),
      fraction: glance.spend.budgetPaise > 0 ? glance.spend.fraction : null,
      isOver: glance.spend.isOverBudget,
      onPress: () => router.push(HOME_ROUTES.month),
    },
    openSettings: () => router.push(HOME_ROUTES.settings),
    openDevelopmentPanel: __DEV__ ? () => router.push(HOME_ROUTES.developmentPanel) : undefined,
  };
}

export type Board = ReturnType<typeof useBoardScreen>;
