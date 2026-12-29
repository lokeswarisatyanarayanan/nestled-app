import { fireEvent, render, screen } from '@testing-library/react-native';

import { CodeField } from '../CodeField';

jest.mock('@/library/haptics/haptics');

const ALLOWED_CHARACTERS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function renderCodeField(value: string, onChangeText = jest.fn(), errorMessage?: string) {
  return render(
    <CodeField
      label="House code"
      value={value}
      onChangeText={onChangeText}
      length={6}
      allowedCharacters={ALLOWED_CHARACTERS}
      errorMessage={errorMessage}
    />,
  );
}

describe('CodeField', () => {
  it('is one labelled field that reads its value letter by letter', async () => {
    await renderCodeField('TAPE');

    const field = screen.getByLabelText('House code');

    expect(field).toHaveAccessibilityValue({ text: 'T A P E' });
  });

  it('turns typing into capitals and drops lookalike characters', async () => {
    const onChangeText = jest.fn();
    await renderCodeField('', onChangeText);

    await fireEvent.changeText(screen.getByLabelText('House code'), 'ta0pe-1i47');

    expect(onChangeText).toHaveBeenCalledWith('TAPE47');
  });

  it('never takes more characters than the code has', async () => {
    const onChangeText = jest.fn();
    await renderCodeField('', onChangeText);

    await fireEvent.changeText(screen.getByLabelText('House code'), 'TAPE47XYZ');

    expect(onChangeText).toHaveBeenCalledWith('TAPE47');
  });

  it('shows the error next to the field', async () => {
    await renderCodeField('TAPE48', jest.fn(), 'No house has that code');

    expect(screen.getByText('No house has that code')).toBeOnTheScreen();
  });
});
