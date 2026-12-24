import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { AddField } from '../AddField';
import { QuantityStepper } from '../QuantityStepper';

describe('AddField', () => {
  it('adds from the chrome key and from the keyboard', async () => {
    const onAdd = jest.fn();
    await render(
      <AddField
        label="Add to the list"
        value="Milk"
        placeholder="Milk, anything"
        onChangeText={() => undefined}
        onAdd={onAdd}
      />,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'Add it' }));
    await fireEvent(screen.getByLabelText('Add to the list'), 'submitEditing');

    expect(onAdd).toHaveBeenCalledTimes(2);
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
