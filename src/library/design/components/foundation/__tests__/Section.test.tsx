import React from 'react';
import { Text } from 'react-native';

import { render, screen } from '@testing-library/react-native';

import { Section } from '../Section';

describe('Section', () => {
  it('shows a title and puts a line between rows, with none after the last', async () => {
    await render(
      <Section title="To get, 3">
        <Text>Milk</Text>
        <Text>Bread</Text>
        <Text>Coffee</Text>
      </Section>,
    );

    expect(screen.getByRole('header', { name: 'To get, 3' })).toBeTruthy();
    expect(screen.getAllByTestId('section-line')).toHaveLength(2);
  });

  it('shows nothing at all when it has no rows', async () => {
    await render(<Section title="Got">{[]}</Section>);

    expect(screen.queryByText('Got')).toBeNull();
  });
});
