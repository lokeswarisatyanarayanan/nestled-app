import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { AddField } from '../AddField';
import { AddSearchField } from '../AddSearchField';
import { QuantityStepper } from '../QuantityStepper';

describe('AddField', () => {
  it('is one button that opens the page for adding', async () => {
    const onPress = jest.fn();
    await render(<AddField label="Add to the list" onPress={onPress} />);

    await fireEvent.press(screen.getByRole('button', { name: 'Add to the list' }));

    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('AddSearchField', () => {
  it('adds from the keyboard and leaves with its word', async () => {
    const onSubmit = jest.fn();
    const onLeave = jest.fn();
    await render(
      <AddSearchField
        label="Add to the list"
        value="Milk"
        placeholder="Milk, anything"
        leaveWord="Done"
        onChangeText={() => undefined}
        onSubmit={onSubmit}
        onLeave={onLeave}
      />,
    );

    await fireEvent(screen.getByLabelText('Add to the list'), 'submitEditing');
    await fireEvent.press(screen.getByRole('button', { name: 'Done' }));

    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(onLeave).toHaveBeenCalledTimes(1);
  });
});

describe('QuantityStepper', () => {
  it('goes up, and will not go below the least', async () => {
    const onLess = jest.fn();
    const onMore = jest.fn();
    await render(
      <QuantityStepper
        label="Buy"
        valueText="1"
        value={1}
        canGoLower={false}
        onLess={onLess}
        onMore={onMore}
      />,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'One more' }));
    await fireEvent.press(screen.getByLabelText('One less'));

    expect(onMore).toHaveBeenCalledTimes(1);
    expect(onLess).not.toHaveBeenCalled();
    expect(screen.getByLabelText('One less')).toBeDisabled();
  });
});
