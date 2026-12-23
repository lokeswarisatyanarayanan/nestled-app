import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { isNetworkError } from '@/library/error/errorCodes';
import { haptics } from '@/library/haptics/haptics';
import { formatTimeAgo } from '@/library/time/formatTime';

import { HOUSE_ERROR_MESSAGES, reasonOf } from '../../domain/houseErrors';
import type { HouseInvitation } from '../../domain/HouseInvitation';
import { HOUSE_ROUTES } from '../../domain/houseRoutes';
import { invitationQueryOptions } from '../../query/invitationQueryOptions';
import { signedInPersonQueryOptions } from '../../query/signedInPersonQueryOptions';
import { useJoinHouseMutation } from '../../query/useJoinHouseMutation';

const COULD_NOT_JOIN = 'Could not join just now. Try again.';
const NEEDS_SIGNAL = 'Joining needs a signal. Check it and try again.';

function messageFor(error: unknown): string {
  const reason = reasonOf(error);
  if (reason) return HOUSE_ERROR_MESSAGES[reason];
  return isNetworkError(error) ? NEEDS_SIGNAL : COULD_NOT_JOIN;
}

function madeItText(invitation: HouseInvitation): string {
  const who = invitation.createdByName || 'Someone';
  return invitation.houseCreatedAt
    ? `Made by ${who}, ${formatTimeAgo(invitation.houseCreatedAt)}.`
    : `Made by ${who}.`;
}

export function useConfirmHouseScreen() {
  const router = useRouter();
  const { code = '' } = useLocalSearchParams<{ code?: string }>();
  const person = useQuery(signedInPersonQueryOptions()).data ?? null;
  const invitationQuery = useQuery({
    ...invitationQueryOptions(code, person?.userId ?? ''),
    enabled: person !== null && code !== '',
  });
  const joinHouseMutation = useJoinHouseMutation();
  const invitation = invitationQuery.data ?? null;

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace(HOUSE_ROUTES.makeOrJoin);

  const joinHouse = async () => {
    if (!person) return;
    try {
      await joinHouseMutation.mutateAsync({ code, person });
      haptics.success();
      router.replace(HOUSE_ROUTES.firstTime);
    } catch (error) {
      showToast.error({ title: messageFor(error), footerButtons: 1 });
    }
  };

  return {
    isLoading: invitationQuery.isPending,
    houseName: invitation?.familyName ?? '',
    madeItText: invitation ? madeItText(invitation) : '',
    errorText: invitationQuery.isError ? messageFor(invitationQuery.error) : null,
    isJoining: joinHouseMutation.isPending,
    joinHouse,
    goBack,
  };
}
