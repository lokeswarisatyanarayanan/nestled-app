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
  kitchenValue,
  moneyValue,
  shoppingListValue,
  greetingLineFor,
  settleToAnswerTitle,
} from '../../domain/homeRows';

export function useBoardScreen() {
  const router = useRouter();
  const { familyId, houseName, other } = useCurrentSession();
  const people = usePeople();
  const houseQuery = useQuery(houseQueryOptions(familyId));
  const membersQuery = useQuery(houseMembersQueryOptions(familyId));
  const glance = useBoardGlance();
  const note = useBoardNote();
  const house = houseQuery.data ?? null;
  const settlement = glance.settlementToAnswer;
  const settleIsWaiting = settlement !== null;

  return {
    houseName,
    faces: house ? facesForHouse(house, membersQuery.data ?? []) : [],
    isLoading: glance.isLoading || note.isLoading,
    hasFailed: glance.hasFailed || note.hasFailed,
    tryAgain: () => {
      glance.tryAgain();
      note.tryAgain();
    },
    sections: boardSections({ isAlone: other === null, settleIsWaiting }),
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
    note: {
      ...note,
      speaking: {
        line: greetingLineFor({
          word: greetingWordAt(new Date()),
          name: people.me.name,
          shopperName: glance.shopperName,
        }),
        under: note.whoSaidIt,
      },
    },
    addLabel: addFieldLabel(glance.shopperName),
    rows: [
      {
        title: 'Shopping list',
        subtitle: glance.toGetLine || undefined,
        glowKey: glance.timesAdded || null,
        value: shoppingListValue({ toGet: glance.toGet, shopperName: glance.shopperName }),
        onPress: () => router.push(HOME_ROUTES.list),
      },
      {
        title: 'Kitchen',
        subtitle: undefined,
        glowKey: null,
        value: kitchenValue(glance.runningOut),
        onPress: () => router.push(HOME_ROUTES.kitchen),
      },
      {
        title: 'Money',
        subtitle: undefined,
        glowKey: null,
        value: moneyValue(glance.balance.direction, glance.balance.amountPaise, people.otherName),
        onPress: () => router.push(HOME_ROUTES.money),
      },
    ],
    openSettings: () => router.push(HOME_ROUTES.settings),
    openDevelopmentPanel: __DEV__ ? () => router.push(HOME_ROUTES.developmentPanel) : undefined,
  };
}

export type Board = ReturnType<typeof useBoardScreen>;
