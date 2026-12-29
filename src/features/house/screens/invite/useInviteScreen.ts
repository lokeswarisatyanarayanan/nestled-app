import { Share } from 'react-native';

import { useQuery } from '@tanstack/react-query';
import * as Clipboard from 'expo-clipboard';
import { useLocalSearchParams, useRouter } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { isFullHouse } from '../../domain/House';
import { HOUSE_ERROR_MESSAGES, reasonOf } from '../../domain/houseErrors';
import { HOUSE_ROUTES, setupStepLabel } from '../../domain/houseRoutes';
import { houseQueryOptions } from '../../query/houseQueryOptions';
import { useMakeNewCodeMutation } from '../../query/useMakeNewCodeMutation';

const COULD_NOT_MAKE_CODE = 'Could not make a new code. Try again.';

export function useInviteScreen() {
  const router = useRouter();
  const { from } = useLocalSearchParams<{ from?: string }>();
  const { familyId, houseName, other } = useCurrentSession();
  const house = useQuery(houseQueryOptions(familyId)).data ?? null;
  const makeNewCodeMutation = useMakeNewCodeMutation();
  const isSettingUp = from !== 'settings';
  const footerButtons = isSettingUp ? 1 : 0;
  const code = house?.code ?? '';

  const sendCode = async () => {
    if (!code) return;
    try {
      await Share.share({
        message: `Join me in ${houseName} on Nestled. The house code is ${code}.`,
      });
    } catch {
      showToast.error({ title: 'Could not open the share sheet', footerButtons });
    }
  };

  const copyCode = async () => {
    if (!code) return;
    await Clipboard.setStringAsync(code);
    showToast.success({ title: 'Code copied', footerButtons });
  };

  const makeNewCode = async () => {
    if (!house) return;
    try {
      const newCode = await makeNewCodeMutation.mutateAsync(house);
      showToast.info({
        title: `New code is ${newCode}. The old one stopped working`,
        footerButtons,
      });
    } catch (error) {
      const reason = reasonOf(error);
      showToast.error({
        title: reason ? HOUSE_ERROR_MESSAGES[reason] : COULD_NOT_MAKE_CODE,
        footerButtons,
      });
    }
  };

  return {
    code,
    isSettingUp,
    stepLabel: setupStepLabel(1),
    isFull: house ? isFullHouse(house) : false,
    otherName: other?.name ?? null,
    isMakingNewCode: makeNewCodeMutation.isPending,
    sendCode,
    copyCode,
    makeNewCode,
    joinAnotherHouse: () => router.push(HOUSE_ROUTES.joinAnotherHouse),
    planTheMonth: () => router.push(HOUSE_ROUTES.planTheMonth),
    goBack: () => (router.canGoBack() ? router.back() : router.replace(HOUSE_ROUTES.home)),
  };
}
