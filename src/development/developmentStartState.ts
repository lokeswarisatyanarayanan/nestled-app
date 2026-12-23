import { Platform, Settings } from 'react-native';

import { memoryAuthClient } from '@/library/auth/memoryAuthClient';
import { dataSource } from '@/library/dataSource';
import { showMessage } from '@/library/design/components/feedback/messageStore';
import { useAppStore } from '@/library/state/useAppStore';
import { MOCK_PEOPLE } from '@/mocks/people';

const PERSON_ARGUMENT = 'startAs';
const MESSAGE_ARGUMENT = 'startMessage';
const MESSAGE_REPEAT_MILLISECONDS = 5000;
const doNothing = () => undefined;

function launchArgument(name: string): string | undefined {
  const value = Platform.OS === 'ios' ? Settings.get(name) : undefined;
  return typeof value === 'string' ? value : undefined;
}

export function applyDevelopmentStartState(): void {
  if (!__DEV__ || dataSource !== 'mock') return;

  const person = MOCK_PEOPLE.find(candidate => candidate.id === launchArgument(PERSON_ARGUMENT));
  if (person) {
    memoryAuthClient.signInAs(person);
    useAppStore.getState().app.setOnboarded(true);
  }

  const message = launchArgument(MESSAGE_ARGUMENT);
  if (message) {
    setInterval(
      () => showMessage({ text: message, onUndo: doNothing }),
      MESSAGE_REPEAT_MILLISECONDS,
    );
  }
}
