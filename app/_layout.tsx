import React, { useEffect, useState } from 'react';

import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
  DMSans_700Bold,
} from '@expo-google-fonts/dm-sans';
import { IMFellDWPica_400Regular } from '@expo-google-fonts/im-fell-dw-pica';
import { NanumPenScript_400Regular } from '@expo-google-fonts/nanum-pen-script';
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
import { ToastHost } from '@/library/design/components/feedback/Toast';
import { queryClient } from '@/library/query/queryClient';
import {
  SessionProvider,
  type SessionPerson,
  type SessionState,
} from '@/library/session/SessionProvider';
import { hydrateStoreFromSecureStorage } from '@/library/state/hydrate';
import { useAppStore } from '@/library/state/useAppStore';
import { startMocks } from '@/mocks/startMocks';

startMocks();

const OPENING_MESSAGE = 'Opening the house';

function toSessionPerson(member: HouseMember, house: House): SessionPerson {
  return {
    userId: member.userId,
    name: member.name,
    initial: member.initials,
    faceTone: member.userId === house.createdById ? 'needsYou' : 'fine',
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

  if (accountQuery.isPending) return { status: 'loading', session: null };
  if (!accountQuery.data) return { status: 'signedOut', session: null };
  if (membershipQuery.isPending) return { status: 'loading', session: null };
  if (!membershipQuery.data) return { status: 'withoutHouse', session: null };
  if (houseQuery.isPending || membersQuery.isPending) return { status: 'loading', session: null };

  const house = houseQuery.data;
  const members = membersQuery.data ?? [];
  const me = members.find(member => member.userId === userId);
  if (!house || !me) return { status: 'withoutHouse', session: null };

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
  return <SessionProvider value={useSessionFromAccountAndHouse()}>{children}</SessionProvider>;
}

export default function RootLayout() {
  const [ready, setReady] = useState(false);
  const [fontsLoaded] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    DMSans_700Bold,
    IMFellDWPica_400Regular,
    NanumPenScript_400Regular,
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
              <Stack screenOptions={{ headerShown: false }} />
            </SessionFromAccountAndHouse>
          ) : (
            <HouseLoaderScreen message={OPENING_MESSAGE} />
          )}
          <ToastHost />
        </KeyboardProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  );
}
