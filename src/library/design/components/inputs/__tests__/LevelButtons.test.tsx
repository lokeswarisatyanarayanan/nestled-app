import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { LevelButtons } from '../LevelButtons';

describe('LevelButtons', () => {
  it('names each button after the item and says which one is pressed', async () => {
    await render(<LevelButtons itemName="Milk" value="low" onChange={() => undefined} />);

    expect(screen.getByLabelText('Milk: Low')).toBeSelected();
    expect(screen.getByLabelText('Milk: Out')).not.toBeSelected();
  });

  it('presses a level, and clears it when the pressed one is tapped again', async () => {
    const onChange = jest.fn();
    await render(<LevelButtons itemName="Milk" value="low" onChange={onChange} />);

    await fireEvent.press(screen.getByLabelText('Milk: Out'));
    await fireEvent.press(screen.getByLabelText('Milk: Low'));

    expect(onChange).toHaveBeenNthCalledWith(1, 'out');
    expect(onChange).toHaveBeenNthCalledWith(2, null);
  });
});
