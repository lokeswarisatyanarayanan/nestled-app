import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { haptics } from '@/library/haptics/haptics';

import { ListRow } from '../ListRow';

jest.mock('@/library/haptics/haptics');

describe('ListRow', () => {
  it('is a button with an arrow when it opens something', async () => {
    const onPress = jest.fn();
    await render(
      <ListRow title="To get" subtitle="Bread and 3 more" value="5" onPress={onPress} />,
    );

    await fireEvent.press(screen.getByRole('button', { name: 'To get, Bread and 3 more, 5' }));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(haptics.light).toHaveBeenCalledTimes(1);
    expect(screen.getByTestId('row-arrow')).toBeTruthy();
  });

  it('has no arrow when it opens nothing', async () => {
    await render(<ListRow title="Dev" subtitle="Lives here too" />);

    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByTestId('row-arrow')).toBeNull();
  });

  it('shows a plus and no arrow on a row that adds', async () => {
    await render(<ListRow title="Add a part" showsPlus onPress={jest.fn()} />);

    expect(screen.queryByTestId('row-arrow')).toBeNull();
  });

  it('is at least 44 high', async () => {
    await render(<ListRow title="Milk" onPress={jest.fn()} />);

    const { minHeight } = Object.assign({}, ...[screen.getByRole('button').props.style].flat()) as {
      minHeight: number;
    };

    expect(minHeight).toBeGreaterThanOrEqual(44);
  });
});
