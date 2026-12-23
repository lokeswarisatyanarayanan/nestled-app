import { useQuery } from '@tanstack/react-query';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { haptics } from '@/library/haptics/haptics';
import { formatTimeAgo } from '@/library/time/formatTime';

import { HOUSE_ERROR_MESSAGES, reasonOf } from '../../domain/houseErrors';
import type { HouseInvitation } from '../../domain/HouseInvitation';
import { HOUSE_ROUTES } from '../../domain/houseRoutes';
import { invitationQueryOptions } from '../../query/invitationQueryOptions';
import { signedInPersonQueryOptions } from '../../query/signedInPersonQueryOptions';
import { useJoinHouseMutation } from '../../query/useJoinHouseMutation';

const COULD_NOT_JOIN = 'Could not join just now. Try again.';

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
  const failureReason = reasonOf(invitationQuery.error);

  const goBack = () =>
    router.canGoBack() ? router.back() : router.replace(HOUSE_ROUTES.makeOrJoin);

  const joinHouse = async () => {
    if (!person) return;
    try {
      await joinHouseMutation.mutateAsync({ code, person });
      haptics.success();
      router.replace(HOUSE_ROUTES.firstTime);
    } catch (error) {
      const reason = reasonOf(error);
      showToast.error({
        title: reason ? HOUSE_ERROR_MESSAGES[reason] : COULD_NOT_JOIN,
        footerButtons: 1,
      });
    }
  };

  return {
    isLoading: invitationQuery.isPending,
    houseName: invitation?.familyName ?? '',
    madeItText: invitation ? madeItText(invitation) : '',
    errorText: invitationQuery.isError
      ? failureReason
        ? HOUSE_ERROR_MESSAGES[failureReason]
        : COULD_NOT_JOIN
      : null,
    isJoining: joinHouseMutation.isPending,
    joinHouse,
    goBack,
  };
}
