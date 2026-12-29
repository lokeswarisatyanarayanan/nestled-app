import React, { useEffect, useState } from 'react';

import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { Kalam_700Bold } from '@expo-google-fonts/kalam';
import { YoungSerif_400Regular } from '@expo-google-fonts/young-serif';
import { QueryClientProvider, useQuery } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { accountQueryOptions } from '@/features/account';
import {
  houseMembersQueryOptions,
  houseQueryOptions,
  membershipQueryOptions,
  type House,
  type HouseMember,
} from '@/features/house';
import { HouseLoaderScreen } from '@/library/design/components/feedback/HouseLoaderScreen';
import { reportError } from '@/library/error/reportError';
import { queryClient } from '@/library/query/queryClient';
import {
  SessionProvider,
  type SessionPerson,
  type SessionState,
} from '@/library/session/SessionProvider';
import { useForgetWhatIsGone } from '@/library/session/useForgetWhatIsGone';
import { useTakesTooLong } from '@/library/session/useTakesTooLong';
import { hydrateStoreFromSecureStorage } from '@/library/state/hydrate';
import { useAppStore } from '@/library/state/useAppStore';

const OPENING_MESSAGE = 'Opening the house';

function toSessionPerson(member: HouseMember, house: House): SessionPerson {
  return {
    userId: member.userId,
    name: member.name,
    initial: member.initials,
    faceTone: member.userId === house.createdById ? 'blush' : 'ink',
  };
}

function useSessionWithoutWaitingForEver(): SessionState {
  const state = useSessionFromAccountAndHouse();
  const [takesTooLong, waitAgain] = useTakesTooLong(state.status === 'loading');

  if (state.status === 'couldNotOpen') {
    reportError('session', new Error('a house query failed'));
  }
  if (!takesTooLong) return state;

  reportError('session', new Error('still loading after ten seconds'));
  return {
    status: 'couldNotOpen',
    session: null,
    tryAgain: () => {
      waitAgain();
      state.tryAgain?.();
    },
  };
}

function useSessionFromAccountAndHouse(): SessionState {
  const accountQuery = useQuery(accountQueryOptions());
  const userId = accountQuery.data?.userId ?? '';
  const membershipQuery = useQuery({ ...membershipQueryOptions(userId), enabled: userId !== '' });
  const familyId = membershipQuery.data?.familyId ?? '';
  const houseQuery = useQuery({ ...houseQueryOptions(familyId), enabled: familyId !== '' });
  const membersQuery = useQuery({
    ...houseMembersQueryOptions(familyId),
    enabled: familyId !== '',
  });
  useForgetWhatIsGone(userId, familyId);

  const couldNotOpen: SessionState = {
    status: 'couldNotOpen',
    session: null,
    tryAgain: () => {
      void membershipQuery.refetch();
      if (familyId === '') return;
      void houseQuery.refetch();
      void membersQuery.refetch();
    },
  };

  const tryAgain = couldNotOpen.tryAgain;
  if (accountQuery.isPending) return { status: 'loading', session: null, tryAgain };
  if (!accountQuery.data) return { status: 'signedOut', session: null };
  if (membershipQuery.isPending) return { status: 'loading', session: null, tryAgain };
  if (membershipQuery.data === undefined) return couldNotOpen;
  if (!membershipQuery.data) return { status: 'withoutHouse', session: null };
  if (houseQuery.isPending || membersQuery.isPending) {
    return { status: 'loading', session: null, tryAgain };
  }
  if (houseQuery.data === undefined || membersQuery.data === undefined) return couldNotOpen;

  const house = houseQuery.data;
  const members = membersQuery.data;
  const me = members.find(member => member.userId === userId);
  if (!house || !me) return { status: 'loading', session: null, tryAgain };

  const other = members.find(member => member.userId !== userId);

  return {
    status: 'ready',
    session: {
      userId,
      familyId,
      houseName: house.name,
      me: toSessionPerson(me, house),
      other: other ? toSessionPerson(other, house) : null,
    },
  };
}

function SessionFromAccountAndHouse({ children }: { children: React.ReactNode }) {
  return <SessionProvider value={useSessionWithoutWaitingForEver()}>{children}</SessionProvider>;
}

const SHEET_GROUP_OPTIONS = {
  presentation: 'transparentModal' as const,
  animation: 'fade' as const,
};

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
    YoungSerif_400Regular,
    Kalam_700Bold,
  });

  useEffect(() => {
    const bootstrap = async () => {
      const set = useAppStore.setState;
      await hydrateStoreFromSecureStorage(set);
      setReady(true);
    };

    bootstrap();
  }, []);

  if (!fontsLoaded) return null;

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider>
        <KeyboardProvider>
          {ready ? (
            <SessionFromAccountAndHouse>
              <Stack screenOptions={{ headerShown: false }}>
                <Stack.Screen name="(sheets)" options={SHEET_GROUP_OPTIONS} />
              </Stack>
            </SessionFromAccountAndHouse>
          ) : (
            <HouseLoaderScreen message={OPENING_MESSAGE} />
          )}
        </KeyboardProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
