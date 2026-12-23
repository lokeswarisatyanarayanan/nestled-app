import { fireEvent, render, screen } from '@testing-library/react-native';

import { LevelPicker } from '../LevelPicker';

jest.mock('@/library/haptics/haptics');

describe('LevelPicker', () => {
  it('is a group of three choices named after the item', async () => {
    await render(<LevelPicker itemName="Rice" value="plenty" onChange={jest.fn()} />);

    expect(screen.getByLabelText('How much Rice is left')).toHaveProp(
      'accessibilityRole',
      'radiogroup',
    );
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('marks only the current level as selected', async () => {
    await render(<LevelPicker itemName="Rice" value="low" onChange={jest.fn()} />);

    expect(screen.getByRole('radio', { name: 'Rice: Low' })).toBeSelected();
    expect(screen.getByRole('radio', { name: 'Rice: Plenty' })).not.toBeSelected();
    expect(screen.getByRole('radio', { name: 'Rice: Out' })).not.toBeSelected();
  });

  it('reports the level that was pressed', async () => {
    const onChange = jest.fn();
    await render(<LevelPicker itemName="Rice" value="plenty" onChange={onChange} />);

    await fireEvent.press(screen.getByRole('radio', { name: 'Rice: Out' }));

    expect(onChange).toHaveBeenCalledWith('out');
  });
});
