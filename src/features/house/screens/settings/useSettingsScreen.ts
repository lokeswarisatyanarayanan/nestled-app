import { useState } from 'react';
import { Alert } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { isNetworkError } from '@/library/error/errorCodes';
import { haptics } from '@/library/haptics/haptics';
import { formatMoney } from '@/library/money/formatMoney';
import { startOverAt } from '@/library/navigation/startOverAt';
import { useCurrentSession } from '@/library/session/useCurrentSession';
import { turnBuzz, turnSounds } from '@/library/state/feedbackSwitches';
import { useAppStore } from '@/library/state/useAppStore';

import { houseNameOrDefault } from '../../domain/housePerson';
import { HOUSE_ROUTES } from '../../domain/houseRoutes';
import { houseQueryOptions } from '../../query/houseQueryOptions';
import { useLeaveHouseMutation } from '../../query/useLeaveHouseMutation';
import { useRenameHouseMutation } from '../../query/useRenameHouseMutation';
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
  const savedName = house?.name ?? houseName;
  const savedBudgetPaise = house?.monthlyBudgetPaise ?? 0;
  const soundsOn = useAppStore(state => state.app.soundsOn);
  const buzzOn = useAppStore(state => state.app.buzzOn);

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
      startOverAt(router, HOUSE_ROUTES.start);
    } catch {
      showToast.error({ title: 'Could not sign out. Try again.', footerButtons: FOOTER_BUTTONS });
    }
  };

  const leaveHouse = async () => {
    if (!house) return;
    try {
      await leaveHouseMutation.mutateAsync({ house, userId });
      startOverAt(router, HOUSE_ROUTES.start);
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
    switches: [
      {
        key: 'month',
        title: 'Your month',
        value: savedBudgetPaise > 0 ? formatMoney(savedBudgetPaise) : 'Not set',
        showsMore: true,
        onPress: () => router.push(HOUSE_ROUTES.yourMonth),
      },
      {
        key: 'sounds',
        title: 'Sounds',
        value: soundsOn ? 'On' : 'Off',
        onPress: () => {
          haptics.select();
          turnSounds(!soundsOn);
        },
      },
      {
        key: 'buzz',
        title: 'Buzz when you tap',
        value: buzzOn ? 'On' : 'Off',
        onPress: () => {
          turnBuzz(!buzzOn);
          haptics.select();
        },
      },
    ],
    people,
    isSigningOut: signOutMutation.isPending,
    changeHouseName: setDraftName,
    saveName,
    signOut,
    askToLeaveHouse,
    goBack: () => (router.canGoBack() ? router.back() : router.replace(HOUSE_ROUTES.home)),
  };
}
