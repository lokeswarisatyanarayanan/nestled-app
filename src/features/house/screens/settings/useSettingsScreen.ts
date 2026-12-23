import { useState } from 'react';
import { Alert } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { isNetworkError } from '@/library/error/errorCodes';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { budgetChoicesFor } from '../../domain/houseBudget';
import { DEFAULT_MONTHLY_BUDGET_PAISE, houseNameOrDefault } from '../../domain/housePerson';
import { HOUSE_ROUTES } from '../../domain/houseRoutes';
import { houseQueryOptions } from '../../query/houseQueryOptions';
import { useLeaveHouseMutation } from '../../query/useLeaveHouseMutation';
import { useRenameHouseMutation } from '../../query/useRenameHouseMutation';
import { useSetMonthlyBudgetMutation } from '../../query/useSetMonthlyBudgetMutation';
import { useSignOutMutation } from '../../query/useSignOutMutation';

const FOOTER_BUTTONS = 2;

export function useSettingsScreen() {
  const router = useRouter();
  const { userId, familyId, houseName, me, other } = useCurrentSession();
  const house = useQuery(houseQueryOptions(familyId)).data ?? null;
  const [draftName, setDraftName] = useState<string | null>(null);
  const renameHouseMutation = useRenameHouseMutation();
  const leaveHouseMutation = useLeaveHouseMutation();
  const signOutMutation = useSignOutMutation();
  const setMonthlyBudgetMutation = useSetMonthlyBudgetMutation();
  const savedName = house?.name ?? houseName;

  const saveName = () => {
    if (!house || draftName === null) return;
    const name = houseNameOrDefault(draftName);
    setDraftName(null);
    if (name === house.name) return;
    renameHouseMutation.mutate(
      { house, name },
      {
        onError: () =>
          showToast.error({ title: 'Could not save the name', footerButtons: FOOTER_BUTTONS }),
      },
    );
  };

  const signOut = async () => {
    try {
      await signOutMutation.mutateAsync();
      router.replace(HOUSE_ROUTES.start);
    } catch {
      showToast.error({ title: 'Could not sign out. Try again.', footerButtons: FOOTER_BUTTONS });
    }
  };

  const leaveHouse = async () => {
    if (!house) return;
    try {
      await leaveHouseMutation.mutateAsync({ house, userId });
      router.replace(HOUSE_ROUTES.start);
    } catch (error) {
      showToast.error({
        title: isNetworkError(error)
          ? 'No signal. You leave the house when it is back.'
          : 'Could not leave the house. Try again.',
        footerButtons: FOOTER_BUTTONS,
      });
    }
  };

  const askToLeaveHouse = () => {
    Alert.alert(
      `Leave ${savedName}?`,
      other
        ? `${other.name} keeps the house, the list and the money log. You can only come back with a new code from ${other.name}.`
        : 'You are the only one here, so the house and its code are removed.',
      [
        { text: 'Stay', style: 'cancel' },
        { text: 'Leave this house', style: 'destructive', onPress: leaveHouse },
      ],
    );
  };

  const people = [
    {
      key: me.userId,
      title: me.name,
      subtitle: 'You',
      face: { initial: me.initial, tone: me.faceTone },
    },
    other
      ? {
          key: other.userId,
          title: other.name,
          subtitle: 'Lives here too',
          face: { initial: other.initial, tone: other.faceTone },
        }
      : {
          key: 'nobody',
          title: 'Nobody else yet',
          subtitle: house ? `Code ${house.code}` : '',
          face: { initial: '', tone: 'empty' as const },
          showsMore: true,
          onPress: () => router.push(HOUSE_ROUTES.inviteFromSettings),
        },
  ];

  return {
    houseName: draftName ?? savedName,
    nameIsSaved: draftName === null && !renameHouseMutation.isPending,
    budgetGroups: [
      {
        name: 'Monthly budget',
        items: budgetChoicesFor(house?.monthlyBudgetPaise ?? DEFAULT_MONTHLY_BUDGET_PAISE),
      },
    ],
    chooseBudget: (key: string) =>
      setMonthlyBudgetMutation.mutate({ familyId, monthlyBudgetPaise: Number(key) }),
    people,
    isSigningOut: signOutMutation.isPending,
    changeHouseName: setDraftName,
    saveName,
    signOut,
    askToLeaveHouse,
    goBack: () => (router.canGoBack() ? router.back() : router.replace(HOUSE_ROUTES.home)),
  };
}
