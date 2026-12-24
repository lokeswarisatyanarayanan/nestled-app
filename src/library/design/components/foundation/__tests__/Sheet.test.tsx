import React from 'react';
import { Alert, Text } from 'react-native';

import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { LEAVE_QUESTION } from '../askBeforeLeaving';
import { Sheet } from '../Sheet';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 47, bottom: 34, left: 0, right: 0 }),
}));

async function pressLeaveWord(word: string) {
  jest.useFakeTimers();
  await fireEvent.press(screen.getByRole('button', { name: word }));
  await act(async () => {
    jest.runAllTimers();
  });
  jest.useRealTimers();
}

describe('Sheet', () => {
  afterEach(() => {
    jest.restoreAllMocks();
    jest.useRealTimers();
  });

  it('has Cancel at the top left and a title, and Cancel leaves', async () => {
    const onLeave = jest.fn();
    await render(
      <Sheet title="Milk" onLeave={onLeave}>
        <Text>Content</Text>
      </Sheet>,
    );

    expect(screen.getByText('Milk')).toBeTruthy();
    await pressLeaveWord('Cancel');

    expect(onLeave).toHaveBeenCalledTimes(1);
  });

  it('asks first when something was typed, and stays when asked to', async () => {
    const onLeave = jest.fn();
    const alert = jest.spyOn(Alert, 'alert').mockImplementation(() => undefined);
    await render(
      <Sheet title="Write a note" onLeave={onLeave} hasTyped>
        <Text>Content</Text>
      </Sheet>,
    );

    await pressLeaveWord('Cancel');

    expect(alert).toHaveBeenCalledWith(
      LEAVE_QUESTION.title,
      LEAVE_QUESTION.text,
      expect.any(Array),
    );
    expect(onLeave).not.toHaveBeenCalled();
  });

  it('leaves after the person says so', async () => {
    const onLeave = jest.fn();
    jest.spyOn(Alert, 'alert').mockImplementation((_title, _text, buttons) => {
      buttons?.find(button => button.text === LEAVE_QUESTION.leave)?.onPress?.();
    });
    await render(
      <Sheet title="Write a note" onLeave={onLeave} hasTyped>
        <Text>Content</Text>
      </Sheet>,
    );

    await pressLeaveWord('Cancel');

    expect(onLeave).toHaveBeenCalledTimes(1);
  });

  it('says Back inside a job with steps', async () => {
    await render(
      <Sheet title="How is this split?" leaveWord="Back" onLeave={jest.fn()}>
        <Text>Content</Text>
      </Sheet>,
    );

    expect(screen.getByRole('button', { name: 'Back' })).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Cancel' })).toBeNull();
  });
});
