import { useState } from 'react';
import { Alert } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { isFullHouse } from '../../domain/House';
import { houseNameOrDefault } from '../../domain/housePerson';
import { HOUSE_ROUTES } from '../../domain/houseRoutes';
import { houseQueryOptions } from '../../query/houseQueryOptions';
import { useLeaveHouseMutation } from '../../query/useLeaveHouseMutation';
import { useRenameHouseMutation } from '../../query/useRenameHouseMutation';
import { useSignOutMutation } from '../../query/useSignOutMutation';

const FOOTER_BUTTONS = 2;

export function useSettingsScreen() {
  const router = useRouter();
  const { userId, familyId, houseName, other } = useCurrentSession();
  const house = useQuery(houseQueryOptions(familyId)).data ?? null;
  const [draftName, setDraftName] = useState<string | null>(null);
  const renameHouseMutation = useRenameHouseMutation();
  const leaveHouseMutation = useLeaveHouseMutation();
  const signOutMutation = useSignOutMutation();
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
    } catch {
      showToast.error({
        title: 'Could not leave the house. Try again.',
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

  return {
    title: savedName,
    houseName: draftName ?? savedName,
    nameIsSaved: draftName === null && !renameHouseMutation.isPending,
    inviteSubtitle: house
      ? isFullHouse(house)
        ? 'Both of you are in'
        : `${house.code}, not used yet`
      : '',
    isSigningOut: signOutMutation.isPending,
    changeHouseName: setDraftName,
    saveName,
    openStaples: () => router.push(HOUSE_ROUTES.editStaples),
    openInvite: () => router.push(HOUSE_ROUTES.inviteFromSettings),
    signOut,
    askToLeaveHouse,
    goBack: () => (router.canGoBack() ? router.back() : router.replace(HOUSE_ROUTES.home)),
  };
}
