import { useState } from 'react';

import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { isNetworkError, isPermissionDenied } from '@/library/error/errorCodes';
import { reportError } from '@/library/error/reportError';
import { haptics } from '@/library/haptics/haptics';
import { startOverAt } from '@/library/navigation/startOverAt';
import { useSessionState } from '@/library/session/useSessionState';

import { HOUSE_CODE_ALPHABET, HOUSE_CODE_LENGTH, isWholeHouseCode } from '../../domain/houseCode';
import { HOUSE_ERROR_MESSAGES, reasonOf } from '../../domain/houseErrors';
import { HOUSE_ROUTES } from '../../domain/houseRoutes';
import { invitationQueryOptions } from '../../query/invitationQueryOptions';
import { signedInPersonQueryOptions } from '../../query/signedInPersonQueryOptions';
import { useCreateHouseMutation } from '../../query/useCreateHouseMutation';
import { useComeBackInMutation } from '../../query/useJoinHouseMutation';
import { useSignOutMutation } from '../../query/useSignOutMutation';

const MINIMUM_FINDING_MILLISECONDS = 1200;
const COULD_NOT_REACH = 'Could not reach Nestled. Check your signal and try again.';
const WAS_REFUSED = 'Nestled would not allow that. Sign out, sign in and try again.';
const DID_NOT_WORK = 'That did not work. Try again.';

function messageFor(error: unknown): string {
  const reason = reasonOf(error);
  if (reason) return HOUSE_ERROR_MESSAGES[reason];
  if (isNetworkError(error)) return COULD_NOT_REACH;
  return isPermissionDenied(error) ? WAS_REFUSED : DID_NOT_WORK;
}

function wait(milliseconds: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

export function useHouseScreen() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { status } = useSessionState();
  const { another } = useLocalSearchParams<{ another?: string }>();
  const person = useQuery(signedInPersonQueryOptions()).data ?? null;
  const [houseName, setHouseName] = useState('');
  const [code, setCode] = useState('');
  const [codeError, setCodeError] = useState<string | null>(null);
  const [isFinding, setIsFinding] = useState(false);
  const createHouseMutation = useCreateHouseMutation();
  const comeBackInMutation = useComeBackInMutation();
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
      reportError('make a house', error);
      showToast.error({ title: messageFor(error) });
    }
  };

  const comeBackIn = async () => {
    if (!person) return;
    try {
      await comeBackInMutation.mutateAsync({ code, person });
      haptics.success();
      startOverAt(router, HOUSE_ROUTES.start);
    } catch (error) {
      reportError('come back in', error);
      refuseCode(messageFor(error));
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
      if (reasonOf(error) === 'alreadyInThisHouse') return await comeBackIn();
      reportError('find a house', error);
      refuseCode(messageFor(error));
    } finally {
      setIsFinding(false);
    }
  };

  const goBack = async () => {
    if (router.canGoBack()) return router.back();
    await signOutMutation.mutateAsync();
    startOverAt(router, HOUSE_ROUTES.start);
  };

  const isMakingAHouse = createHouseMutation.isPending || createHouseMutation.isSuccess;

  return {
    isAlreadyHome: status === 'ready' && another !== '1' && !isMakingAHouse,
    homeRoute: HOUSE_ROUTES.home,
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
