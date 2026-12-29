import { AccessibilityInfo } from 'react-native';

import { hideMessage, showMessage, undoMessage, useMessageStore } from '../messageStore';

const current = () => useMessageStore.getState().current;

describe('messageStore', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => undefined);
    hideMessage();
  });

  afterEach(() => {
    jest.useRealTimers();
    jest.restoreAllMocks();
  });

  it('shows one message at a time', () => {
    showMessage({ text: 'Milk is on the list' });
    showMessage({ text: 'Curd is on the list' });

    expect(current()?.text).toBe('Curd is on the list');
  });

  it('goes away after six seconds, counted from the newest message', () => {
    showMessage({ text: 'Milk is on the list' });
    jest.advanceTimersByTime(4000);
    showMessage({ text: 'Curd is on the list' });
    jest.advanceTimersByTime(5999);
    expect(current()?.text).toBe('Curd is on the list');

    jest.advanceTimersByTime(1);
    expect(current()).toBeNull();
  });

  it('undoes once and hides', () => {
    const onUndo = jest.fn();
    showMessage({ text: 'Took milk off', onUndo });

    undoMessage();
    undoMessage();

    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(current()).toBeNull();
  });

  it('is read out, and says when it can be undone', () => {
    showMessage({ text: 'Took milk off', onUndo: () => undefined });
    showMessage({ text: 'That did not save. Try again.', tone: 'failed' });

    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenCalledWith(
      'Took milk off. Undo is available.',
    );
    expect(AccessibilityInfo.announceForAccessibility).toHaveBeenLastCalledWith(
      'That did not save. Try again.',
    );
    expect(current()?.tone).toBe('failed');
  });
});
