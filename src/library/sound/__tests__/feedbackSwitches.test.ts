import { createAudioPlayer } from 'expo-audio';
import * as Haptics from 'expo-haptics';

import { haptics } from '@/library/haptics/haptics';
import { turnBuzz, turnSounds } from '@/library/state/feedbackSwitches';
import { useAppStore } from '@/library/state/useAppStore';

import { sounds } from '../sounds';

jest.mock('expo-haptics', () => ({
  selectionAsync: jest.fn(async () => undefined),
  impactAsync: jest.fn(async () => undefined),
  notificationAsync: jest.fn(async () => undefined),
  ImpactFeedbackStyle: { Light: 'light', Medium: 'medium', Heavy: 'heavy', Rigid: 'rigid' },
  NotificationFeedbackType: { Success: 'success', Warning: 'warning', Error: 'error' },
}));

jest.mock('@/library/storage/secureStore', () => ({
  saveItem: jest.fn(async () => undefined),
  getItem: jest.fn(async () => null),
}));

function playersMade(): number {
  return (createAudioPlayer as jest.Mock).mock.results.length;
}

function timesPlayed(): number {
  return (createAudioPlayer as jest.Mock).mock.results.reduce(
    (total, result) => total + result.value.play.mock.calls.length,
    0,
  );
}

describe('sounds and buzz', () => {
  beforeEach(() => {
    turnSounds(true);
    turnBuzz(true);
  });

  it('are both on until someone turns them off', () => {
    useAppStore.getState().resetAppState();

    expect(useAppStore.getState().app.soundsOn).toBe(true);
    expect(useAppStore.getState().app.buzzOn).toBe(true);
  });

  it('plays a sound, and keeps one player for each sound', () => {
    const before = timesPlayed();
    sounds.key();
    const playersAfterFirst = playersMade();
    sounds.key();

    expect(timesPlayed()).toBe(before + 2);
    expect(playersMade()).toBe(playersAfterFirst);
  });

  it('is silent when sounds are off, and still buzzes', () => {
    turnSounds(false);
    const before = timesPlayed();
    (Haptics.impactAsync as jest.Mock).mockClear();

    sounds.coin();
    haptics.medium();

    expect(timesPlayed()).toBe(before);
    expect(Haptics.impactAsync).toHaveBeenCalledTimes(1);
  });

  it('does not buzz when buzz is off', () => {
    turnBuzz(false);
    (Haptics.impactAsync as jest.Mock).mockClear();
    (Haptics.notificationAsync as jest.Mock).mockClear();

    haptics.key();
    haptics.success();

    expect(Haptics.impactAsync).not.toHaveBeenCalled();
    expect(Haptics.notificationAsync).not.toHaveBeenCalled();
  });
});
