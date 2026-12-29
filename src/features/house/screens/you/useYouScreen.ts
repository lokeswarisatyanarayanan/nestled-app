import { useState } from 'react';
import { Alert } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { hasErrorCode, isNetworkError } from '@/library/error/errorCodes';
import { haptics } from '@/library/haptics/haptics';
import { startOverAt } from '@/library/navigation/startOverAt';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { houseRepository } from '../../data/houseRepository';
import {
  deleteAccountFailure,
  deleteAccountQuestion,
  LONGEST_NAME,
  nameToSave,
} from '../../domain/accountWords';
import { HOUSE_ROUTES } from '../../domain/houseRoutes';
import { houseQueryOptions } from '../../query/houseQueryOptions';
import {
  useChangeMyNameMutation,
  useDeleteMyAccountMutation,
  useSendPasswordLinkMutation,
} from '../../query/useAccountMutations';

export function useYouScreen() {
  const router = useRouter();
  const { userId, familyId, me, other } = useCurrentSession();
  const house = useQuery(houseQueryOptions(familyId)).data ?? null;
  const changeName = useChangeMyNameMutation();
  const sendPasswordLink = useSendPasswordLinkMutation();
  const deleteAccount = useDeleteMyAccountMutation();
  const [name, setName] = useState(me.name);

  const save = () => {
    const newName = nameToSave(name, me.name);
    if (name.trim() === '') {
      haptics.error();
      return;
    }
    router.back();
    if (!newName) return;
    changeName.mutate(
      { userId, name: newName },
      {
        onSuccess: () => showToast.success({ title: 'Name saved', aboveTabBar: true }),
        onError: () => showToast.error({ title: 'Could not save your name. Try again.' }),
      },
    );
  };

  const deleteForGood = async () => {
    if (!house) return;
    try {
      await deleteAccount.mutateAsync({ house, userId });
      startOverAt(router, HOUSE_ROUTES.start);
    } catch (error) {
      const failure = hasErrorCode(error, 'AUTH_EXPIRED_SESSION')
        ? 'needsFreshSignIn'
        : isNetworkError(error)
          ? 'noSignal'
          : 'other';
      showToast.error({ title: deleteAccountFailure(failure) });
    }
  };

  return {
    name,
    setName,
    longestName: LONGEST_NAME,
    email: houseRepository.signedInEmail(),
    hasTyped: name.trim() !== me.name,
    save,
    changePassword: () =>
      sendPasswordLink.mutate(undefined, {
        onSuccess: () => showToast.success({ title: 'We sent you a link to change it' }),
        onError: () => showToast.error({ title: 'Could not send the link. Check your signal.' }),
      }),
    isDeleting: deleteAccount.isPending,
    askToDelete: () => {
      haptics.warning();
      const question = deleteAccountQuestion(other?.name ?? null);
      Alert.alert(question.title, question.text, [
        { text: 'Keep my account', style: 'cancel' },
        { text: 'Delete my account', style: 'destructive', onPress: () => void deleteForGood() },
      ]);
    },
    cancel: () => router.back(),
  };
}
