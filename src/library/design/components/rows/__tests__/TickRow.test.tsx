import { fireEvent, render, screen } from '@testing-library/react-native';

import { TickRow } from '../TickRow';

jest.mock('@/library/haptics/haptics');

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

  it('asks to be toggled once for each press', async () => {
    const onToggle = jest.fn();
    await render(<TickRow title="Milk" checked={false} onToggle={onToggle} />);

    await fireEvent.press(screen.getByRole('checkbox'));

    expect(onToggle).toHaveBeenCalledTimes(1);
  });

  it('is disabled when nothing listens for a toggle', async () => {
    await render(<TickRow title="Milk" checked />);

    expect(screen.getByRole('checkbox')).toBeDisabled();
  });
});
