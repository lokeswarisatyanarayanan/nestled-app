import { useState } from 'react';

import { useRouter, type Href } from 'expo-router';

import { memoryAuthClient } from '@/library/auth/memoryAuthClient';
import { dataSource } from '@/library/dataSource';
import { showToast } from '@/library/design/components/feedback/showToast';
import { queryClient } from '@/library/query/queryClient';
import { useAppStore } from '@/library/state/useAppStore';
import { deleteItem } from '@/library/storage/secureStore';
import { devJoinsHouse, type DevJoinsResult } from '@/mocks/devJoinsHouse';
import { DEV, MARA } from '@/mocks/people';
import { seedBeforeAnyHouse, seedEmptyHouse, seedMemoryDatabase } from '@/mocks/seedMemoryDatabase';

import { readDevelopmentSwitches, setFailing, setSlowLoading } from './developmentSwitches';

export interface DevelopmentPanelRow {
  key: string;
  title: string;
  subtitle: string;
  onPress: () => void;
}

const START_ROUTE = '/' as Href;
const GALLERY_ROUTE = '/gallery' as Href;

const DEV_JOINS_MESSAGES: Record<DevJoinsResult, string> = {
  joined: 'Dev joined the house',
  alreadyThere: 'Dev is already in the house',
  noHouse: 'Mara has no house yet',
};

export function useDevelopmentPanelScreen() {
  const router = useRouter();
  const [switches, setSwitches] = useState(readDevelopmentSwitches);
  const usesMockData = dataSource === 'mock';

  const startOver = () => router.replace(START_ROUTE);

  const seeAs = (person: typeof MARA) => {
    memoryAuthClient.signInAs(person);
    startOver();
  };

  const startAgainFromWelcome = async () => {
    seedBeforeAnyHouse();
    await deleteItem('onboarded');
    useAppStore.getState().app.setOnboarded(false);
    startOver();
  };

  const toggleSlowLoading = () => {
    setSlowLoading(!switches.isSlow);
    setSwitches(readDevelopmentSwitches());
    queryClient.resetQueries();
  };

  const toggleFailing = () => {
    setFailing(!switches.isFailing);
    setSwitches(readDevelopmentSwitches());
    queryClient.resetQueries();
  };

  const mockRows: DevelopmentPanelRow[] = [
    {
      key: 'mara',
      title: 'See the app as Mara',
      subtitle: 'She made the house',
      onPress: () => seeAs(MARA),
    },
    {
      key: 'dev',
      title: 'See the app as Dev',
      subtitle: 'He joined with the code',
      onPress: () => seeAs(DEV),
    },
    {
      key: 'devJoins',
      title: 'Dev joins',
      subtitle: 'Adds Dev to the house Mara is in',
      onPress: async () => showToast.info({ title: DEV_JOINS_MESSAGES[await devJoinsHouse()] }),
    },
    {
      key: 'welcome',
      title: 'Start again from welcome',
      subtitle: 'Signed out, no house, nothing saved',
      onPress: startAgainFromWelcome,
    },
    {
      key: 'full',
      title: 'Full house',
      subtitle: 'The sample list, kitchen, notes and money',
      onPress: () => {
        seedMemoryDatabase();
        startOver();
      },
    },
    {
      key: 'empty',
      title: 'Empty house',
      subtitle: 'Mara and Dev with nothing in it',
      onPress: () => {
        seedEmptyHouse();
        startOver();
      },
    },
    {
      key: 'slow',
      title: 'Slow loading',
      subtitle: switches.isSlow ? 'On' : 'Off',
      onPress: toggleSlowLoading,
    },
    {
      key: 'error',
      title: 'Show an error',
      subtitle: switches.isFailing ? 'On' : 'Off',
      onPress: toggleFailing,
    },
  ];

  const galleryRow: DevelopmentPanelRow = {
    key: 'gallery',
    title: 'Component gallery',
    subtitle: 'Every component on paper and ink',
    onPress: () => router.push(GALLERY_ROUTE),
  };

  return {
    rows: usesMockData ? [...mockRows, galleryRow] : [galleryRow],
    note: usesMockData ? null : 'The rest of this panel only works on mock data.',
    goBack: () => (router.canGoBack() ? router.back() : startOver()),
  };
}
