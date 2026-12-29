import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react-native';

import { SegmentedTabs } from '../SegmentedTabs';

const TABS = [
  { key: 'list' as const, label: 'To get' },
  { key: 'kitchen' as const, label: 'Kitchen' },
];

describe('SegmentedTabs', () => {
  it('shows both side by side and says which is chosen', async () => {
    await render(<SegmentedTabs tabs={TABS} value="list" onChange={() => undefined} />);

    expect(screen.getByRole('tab', { name: 'To get' })).toBeSelected();
    expect(screen.getByRole('tab', { name: 'Kitchen' })).not.toBeSelected();
  });

  it('changes only when the other one is tapped', async () => {
    const onChange = jest.fn();
    await render(<SegmentedTabs tabs={TABS} value="list" onChange={onChange} />);

    await fireEvent.press(screen.getByRole('tab', { name: 'To get' }));
    await fireEvent.press(screen.getByRole('tab', { name: 'Kitchen' }));

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith('kitchen');
  });
});
