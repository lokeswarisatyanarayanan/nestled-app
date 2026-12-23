import { useState } from 'react';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { useSessionState } from '@/library/session/useSessionState';

import { HOUSE_CODE_ALPHABET, HOUSE_CODE_LENGTH, isWholeHouseCode } from '../../domain/houseCode';
import { HOUSE_ERROR_MESSAGES, reasonOf } from '../../domain/houseErrors';
import { HOUSE_ROUTES } from '../../domain/houseRoutes';
import { invitationQueryOptions } from '../../query/invitationQueryOptions';
import { signedInPersonQueryOptions } from '../../query/signedInPersonQueryOptions';
import { useCreateHouseMutation } from '../../query/useCreateHouseMutation';
import { useSignOutMutation } from '../../query/useSignOutMutation';

const MINIMUM_FINDING_MILLISECONDS = 1200;
const COULD_NOT_REACH = 'Could not reach Nestled. Check your signal and try again.';

function wait(milliseconds: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

export function useHouseScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { status } = useSessionState();
  const person = useQuery(signedInPersonQueryOptions()).data ?? null;
  const [houseName, setHouseName] = useState('');
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [isFinding, setIsFinding] = useState(false);
  const createHouseMutation = useCreateHouseMutation();
  const signOutMutation = useSignOutMutation();

  const refuseCode = (message: string) => {
    haptics.error();
    setCodeError(message);
  };

  const createHouse = async () => {
    if (!person) return;
    try {
      await createHouseMutation.mutateAsync({ name: houseName, person });
      haptics.success();
      router.replace(HOUSE_ROUTES.invite);
    } catch (error) {
      const reason = reasonOf(error);
      showToast.error({ title: reason ? HOUSE_ERROR_MESSAGES[reason] : COULD_NOT_REACH });
    }
  };

  const findHouse = async () => {
    if (!person) return;
    if (!isWholeHouseCode(code)) return refuseCode(HOUSE_ERROR_MESSAGES.codeNotFound);

    setIsFinding(true);
    try {
      await Promise.all([
        queryClient.fetchQuery(invitationQueryOptions(code, person.userId)),
        wait(MINIMUM_FINDING_MILLISECONDS),
      ]);
      haptics.success();
      router.push(HOUSE_ROUTES.confirm(code));
    } catch (error) {
      const reason = reasonOf(error);
      refuseCode(reason ? HOUSE_ERROR_MESSAGES[reason] : COULD_NOT_REACH);
    } finally {
      setIsFinding(false);
    }
  };

  const goBack = async () => {
    if (router.canGoBack()) return router.back();
    await signOutMutation.mutateAsync();
    router.replace(HOUSE_ROUTES.start);
  };

  return {
    canCreateHouse: status !== 'ready',
    houseName,
    code,
    codeError,
    codeLength: HOUSE_CODE_LENGTH,
    codeCharacters: HOUSE_CODE_ALPHABET,
    isFinding,
    findingMessage: `Looking for ${code || 'the house'}`,
    isCreating: createHouseMutation.isPending,
    isReady: person !== null,
    changeHouseName: setHouseName,
    changeCode: (value: string) => {
      setCode(value);
      setCodeError(null);
    },
    createHouse,
    findHouse,
    goBack,
  };
}
