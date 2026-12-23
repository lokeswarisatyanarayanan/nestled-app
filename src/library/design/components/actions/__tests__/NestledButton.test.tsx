import { fireEvent, render, screen } from '@testing-library/react-native';

import { haptics } from '@/library/haptics/haptics';

import { NestledButton } from '../NestledButton';

jest.mock('@/library/haptics/haptics');

describe('NestledButton', () => {
  beforeEach(() => jest.clearAllMocks());

  it('is a button named after its label', async () => {
    await render(<NestledButton label="Add to the list" onPress={jest.fn()} />);

    const button = screen.getByRole('button', { name: 'Add to the list' });

    expect(button).toBeEnabled();
    expect(button).not.toBeBusy();
  });

  it('runs the press with a light tap', async () => {
    const onPress = jest.fn();
    await render(<NestledButton label="Add to the list" onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button'));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(haptics.light).toHaveBeenCalledTimes(1);
  });

  it('warns when the press removes something', async () => {
    await render(<NestledButton label="Take it off" variant="danger" onPress={jest.fn()} />);

    await fireEvent.press(screen.getByRole('button'));

    expect(haptics.warning).toHaveBeenCalledTimes(1);
  });

  it('ignores presses while disabled', async () => {
    const onPress = jest.fn();
    await render(<NestledButton label="Add to the list" disabled onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button'));

    expect(screen.getByRole('button')).toBeDisabled();
    expect(onPress).not.toHaveBeenCalled();
  });

  it('is busy and ignores presses while loading', async () => {
    const onPress = jest.fn();
    await render(<NestledButton label="Add to the list" loading onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button'));

    expect(screen.getByRole('button')).toBeBusy();
    expect(onPress).not.toHaveBeenCalled();
  });
});
