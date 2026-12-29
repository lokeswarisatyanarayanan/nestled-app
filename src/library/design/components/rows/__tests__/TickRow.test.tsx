import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { TickRow } from '../TickRow';

jest.mock('@/library/haptics/haptics');
jest.mock('@/library/sound/sounds');

const HOLD = 620;

describe('TickRow', () => {
  it('is a checkbox named after its title and subtitle', async () => {
    await render(
      <TickRow title="Milk" subtitle="Dev added" checked={false} onToggle={jest.fn()} />,
    );

    const row = screen.getByRole('checkbox', { name: 'Milk, Dev added' });

    expect(row).not.toBeChecked();
    expect(row).toBeEnabled();
  });

  it('says when it is ticked', async () => {
    await render(<TickRow title="Milk" checked onToggle={jest.fn()} />);

    expect(screen.getByRole('checkbox', { name: 'Milk' })).toBeChecked();
  });

  it('shows the tick at once, waits, and only then asks to be toggled', async () => {
    jest.useFakeTimers();
    const onToggle = jest.fn();
    await render(<TickRow title="Milk" checked={false} onToggle={onToggle} />);

    await fireEvent.press(screen.getByRole('checkbox'));
    await act(async () => {
      jest.advanceTimersByTime(HOLD - 20);
    });

    expect(onToggle).not.toHaveBeenCalled();

    await act(async () => {
      jest.advanceTimersByTime(40);
    });

    expect(onToggle).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });

  it('undoes the tick when tapped again before it moves', async () => {
    jest.useFakeTimers();
    const onToggle = jest.fn();
    await render(<TickRow title="Milk" checked={false} onToggle={onToggle} />);

    await fireEvent.press(screen.getByRole('checkbox'));
    await fireEvent.press(screen.getByRole('checkbox'));
    await act(async () => {
      jest.advanceTimersByTime(HOLD * 2);
    });

    expect(onToggle).not.toHaveBeenCalled();
    jest.useRealTimers();
  });

  it('opens the item from the name and ticks from the circle', async () => {
    jest.useFakeTimers();
    const onToggle = jest.fn();
    const onOpen = jest.fn();
    await render(
      <TickRow
        title="Milk"
        value="2 packets"
        checked={false}
        onToggle={onToggle}
        onOpen={onOpen}
      />,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Milk, 2 packets' }));

    expect(onOpen).toHaveBeenCalledTimes(1);
    expect(onToggle).not.toHaveBeenCalled();

    await fireEvent.press(screen.getByRole('checkbox', { name: 'Got Milk' }));
    await act(async () => {
      jest.advanceTimersByTime(HOLD + 20);
    });

    expect(onToggle).toHaveBeenCalledTimes(1);
    jest.useRealTimers();
  });

  it('is disabled when nothing listens for a toggle', async () => {
    await render(<TickRow title="Milk" checked />);

    expect(screen.getByRole('checkbox')).toBeDisabled();
  });
});
