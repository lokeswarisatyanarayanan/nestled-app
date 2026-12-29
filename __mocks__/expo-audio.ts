export const createAudioPlayer = jest.fn(() => ({
  play: jest.fn(),
  seekTo: jest.fn(async () => undefined),
}));

export const setAudioModeAsync = jest.fn(async () => undefined);
