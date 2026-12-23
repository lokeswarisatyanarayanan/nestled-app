import { createAudioPlayer, setAudioModeAsync, type AudioPlayer } from 'expo-audio';

import { useAppStore } from '@/library/state/useAppStore';

const SOURCES = {
  key: require('@assets/sounds/key.wav'),
  chrome: require('@assets/sounds/chrome.wav'),
  deck: require('@assets/sounds/deck.wav'),
  tick: require('@assets/sounds/tick.wav'),
  coin: require('@assets/sounds/coin.wav'),
  stamp: require('@assets/sounds/stamp.wav'),
  tape: require('@assets/sounds/tape.wav'),
};

export type SoundName = keyof typeof SOURCES;

const players = new Map<SoundName, AudioPlayer>();
let audioModeIsSet = false;

function keepMusicPlaying(): void {
  if (audioModeIsSet) return;
  audioModeIsSet = true;
  setAudioModeAsync({ playsInSilentMode: false, interruptionMode: 'mixWithOthers' }).catch(
    () => undefined,
  );
}

function playerOf(name: SoundName): AudioPlayer {
  const existing = players.get(name);
  if (existing) return existing;

  const created = createAudioPlayer(SOURCES[name]);
  players.set(name, created);
  return created;
}

function play(name: SoundName): void {
  if (!useAppStore.getState().app.soundsOn) return;
  try {
    keepMusicPlaying();
    const player = playerOf(name);
    void Promise.resolve(player.seekTo(0)).catch(() => undefined);
    player.play();
  } catch {
    players.delete(name);
  }
}

export const sounds = {
  key: () => play('key'),
  chrome: () => play('chrome'),
  deck: () => play('deck'),
  tick: () => play('tick'),
  coin: () => play('coin'),
  stamp: () => play('stamp'),
  tape: () => play('tape'),
};
