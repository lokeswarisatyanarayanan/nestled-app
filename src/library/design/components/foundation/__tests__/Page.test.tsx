import React from 'react';
import { AccessibilityInfo, Text } from 'react-native';

import { act, fireEvent, render, screen } from '@testing-library/react-native';

import { hideMessage, showMessage } from '../../feedback/messageStore';
import { Page } from '../Page';
import { TabsBelow } from '../TabsBelow';

jest.mock('react-native-safe-area-context', () => ({
  useSafeAreaInsets: () => ({ top: 47, bottom: 34, left: 0, right: 0 }),
}));

function textOrder(): string[] {
  return screen
    .getAllByText(/^(Header|Content|Curd is on the list|Main button|Tabs)$/)
    .map(node => String(node.props.children));
}

describe('Page', () => {
  beforeEach(() => {
    jest.spyOn(AccessibilityInfo, 'announceForAccessibility').mockImplementation(() => undefined);
  });

  afterEach(async () => {
    await act(async () => hideMessage());
    jest.restoreAllMocks();
  });

  it('puts the five parts in order, with the message above the main button', async () => {
    await render(
      <Page
        header={<Text>Header</Text>}
        mainButton={<Text>Main button</Text>}
        tabs={<Text>Tabs</Text>}
      >
        <Text>Content</Text>
      </Page>,
    );
    await act(async () => showMessage({ text: 'Curd is on the list' }));

    expect(textOrder()).toEqual([
      'Header',
      'Content',
      'Curd is on the list',
      'Main button',
      'Tabs',
    ]);
  });

  it('shows a message that was sent before the screen opened, and undoes it', async () => {
    const onUndo = jest.fn();
    showMessage({ text: 'Curd is on the list', onUndo });
    await render(
      <Page>
        <Text>Content</Text>
      </Page>,
    );

    expect(screen.getByText('Curd is on the list')).toBeTruthy();
    await fireEvent.press(screen.getByRole('button', { name: 'Undo' }));

    expect(onUndo).toHaveBeenCalledTimes(1);
    expect(screen.queryByText('Curd is on the list')).toBeNull();
  });

  it('shows a server failure without a tick or undo', async () => {
    await render(
      <Page>
        <Text>Content</Text>
      </Page>,
    );
    await act(async () => showMessage({ text: 'That did not save. Try again.', tone: 'failed' }));

    expect(screen.getByText('That did not save. Try again.')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Undo' })).toBeNull();
  });

  it('keeps its button above the tabs on any page inside the tab layout', async () => {
    await render(
      <TabsBelow>
        <Page mainButton={<Text>Main button</Text>}>
          <Text>Content</Text>
        </Page>
      </TabsBelow>,
    );

    expect(screen.getByTestId('page-buttons').props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ paddingBottom: 16 })]),
    );
  });

  it('keeps clear of the bottom of the phone on a page with no tabs', async () => {
    await render(
      <Page mainButton={<Text>Main button</Text>}>
        <Text>Content</Text>
      </Page>,
    );

    expect(screen.getByTestId('page-buttons').props.style).toEqual(
      expect.arrayContaining([expect.objectContaining({ paddingBottom: 34 })]),
    );
  });
});
