import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';

import { render, screen } from '@testing-library/react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { NestledButton } from '../actions/NestledButton';
import { RoundButton } from '../actions/RoundButton';
import { NoteCard } from '../boxes/NoteCard';
import { TextScalePreview } from '../foundation/TextScalePreview';
import { AddField } from '../inputs/AddField';
import { AddSearchField } from '../inputs/AddSearchField';
import { ChipButtons } from '../inputs/ChipButtons';
import { QuantityStepper } from '../inputs/QuantityStepper';
import { SegmentedTabs } from '../inputs/SegmentedTabs';
import { HeaderButton } from '../navigation/HeaderButton';
import { HeaderPill } from '../navigation/HeaderPill';
import { TabBar } from '../navigation/TabBar';
import { ListRow } from '../rows/ListRow';
import { TickRow } from '../rows/TickRow';

const SMALLEST_TAP = 44;
const nothing = () => undefined;
const PHONE = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

type Role = 'button' | 'tab' | 'checkbox' | 'switch';
type Measured = { props: Record<string, unknown>; children: (Measured | string)[] };

const numberOf = (value: unknown) => (typeof value === 'number' ? value : 0);

function styleOf(element: Measured): Record<string, unknown> {
  return (StyleSheet.flatten(element.props.style as never) ?? {}) as Record<string, unknown>;
}

function smallestSizeOf(element: Measured, side: 'height' | 'width'): number {
  const style = styleOf(element);
  if (style.position === 'absolute') return 0;
  if (side === 'width' && style.flex) return Infinity;
  const fixed = numberOf(style[side]);
  if (fixed) return fixed;
  const smallest = numberOf(style[side === 'height' ? 'minHeight' : 'minWidth']);
  const inside = element.children
    .filter((child): child is Measured => typeof child !== 'string')
    .map(child => smallestSizeOf(child, side));
  return Math.max(smallest, ...inside);
}

function tapSizeOf(role: Role, name: string): { width: number; height: number } {
  const element = screen.getByRole(role, { name }) as unknown as Measured;
  const reach = numberOf(element.props.hitSlop) * 2;
  return {
    width: smallestSizeOf(element, 'width') + reach,
    height: smallestSizeOf(element, 'height') + reach,
  };
}

async function expectATapTarget(element: React.ReactElement, role: Role, name: string) {
  const view = await render(<SafeAreaProvider initialMetrics={PHONE}>{element}</SafeAreaProvider>);
  const size = tapSizeOf(role, name);

  expect({ name, tall: size.height >= SMALLEST_TAP, wide: size.width >= SMALLEST_TAP }).toEqual({
    name,
    tall: true,
    wide: true,
  });
  await view.unmount();
}

describe('every control is at least 44 by 44 and has a spoken name', () => {
  it('holds for the buttons', async () => {
    await expectATapTarget(<NestledButton label="Save" onPress={nothing} />, 'button', 'Save');
    await expectATapTarget(
      <NestledButton label="Have a look" size="medium" onPress={nothing} />,
      'button',
      'Have a look',
    );
    await expectATapTarget(
      <NestledButton label="Remove it" variant="danger" size="small" onPress={nothing} />,
      'button',
      'Remove it',
    );
    await expectATapTarget(
      <RoundButton icon="back" accessibilityLabel="Back" onPress={nothing} />,
      'button',
      'Back',
    );
  });

  it('holds for the header and the tabs', async () => {
    await expectATapTarget(<HeaderPill label="Edit" onPress={nothing} />, 'button', 'Edit');
    await expectATapTarget(
      <HeaderButton label="Write a note" onPress={nothing} />,
      'button',
      'Write a note',
    );
    await expectATapTarget(
      <TabBar
        items={[
          { key: 'home', label: 'Home', icon: 'home', selected: true, onPress: nothing },
          { key: 'list', label: 'Shopping', icon: 'list', selected: false, onPress: nothing },
        ]}
      />,
      'tab',
      'Shopping',
    );
    await expectATapTarget(
      <SegmentedTabs
        tabs={[
          { key: 'list', label: 'To get' },
          { key: 'kitchen', label: 'Kitchen' },
        ]}
        value="list"
        onChange={nothing}
      />,
      'tab',
      'Kitchen',
    );
  });

  it('holds for adding and picking', async () => {
    await expectATapTarget(
      <AddField label="Add to the list" onPress={nothing} />,
      'button',
      'Add to the list',
    );
    await expectATapTarget(
      <AddSearchField
        label="Add to the list"
        value=""
        placeholder="Milk, anything"
        leaveWord="Cancel"
        onChangeText={nothing}
        onSubmit={nothing}
        onLeave={nothing}
      />,
      'button',
      'Cancel',
    );
    await expectATapTarget(
      <ChipButtons
        title="Quick reply"
        chips={[{ key: 'thanks', label: 'Thank you', onPress: nothing }]}
      />,
      'button',
      'Thank you',
    );
    await expectATapTarget(
      <QuantityStepper
        label="Buy"
        valueText="2"
        value={2}
        canGoLower
        onLess={nothing}
        onMore={nothing}
      />,
      'button',
      'One more',
    );
  });

  it('holds for rows, ticks, switches and the note card', async () => {
    await expectATapTarget(<ListRow title="Kitchen" onPress={nothing} />, 'button', 'Kitchen');
    await expectATapTarget(
      <ListRow
        title="Milk"
        action={{ label: 'Undo', accessibilityLabel: 'Take Milk off again', onPress: nothing }}
      />,
      'button',
      'Take Milk off again',
    );
    await expectATapTarget(
      <ListRow title="Sounds" switchedOn onPress={nothing} />,
      'switch',
      'Sounds',
    );
    await expectATapTarget(
      <TickRow title="Milk" checked={false} onToggle={nothing} onOpen={nothing} />,
      'checkbox',
      'Got Milk',
    );
    await expectATapTarget(
      <NoteCard
        title="Last note"
        text="We need milk"
        by="Dev, 24 min ago"
        openLabel="Open notes"
        onOpen={nothing}
        word="Reply"
        wordLabel="Reply with a note"
        onWord={nothing}
      />,
      'button',
      'Reply with a note',
    );
  });
});

describe('at large text sizes', () => {
  it('moves the value under the name so the row can grow', async () => {
    await render(
      <TextScalePreview scale={2}>
        <ListRow title="Spent this month" value="₹1,24,000" onPress={nothing} />
      </TextScalePreview>,
    );

    const title = screen.getByText('Spent this month');
    const value = screen.getByText('₹1,24,000');

    expect(value.parent).toBe(title.parent);
  });

  it('keeps the value beside the name at the usual size', async () => {
    await render(
      <TextScalePreview scale={1 / Dimensions.get('window').fontScale}>
        <ListRow title="Spent this month" value="₹1,24,000" onPress={nothing} />
      </TextScalePreview>,
    );

    const title = screen.getByText('Spent this month');
    const value = screen.getByText('₹1,24,000');

    expect(value.parent).not.toBe(title.parent);
  });

  it('sets a smallest height, never a fixed one, so rows grow with their text', async () => {
    await render(<ListRow title="Milk" subtitle="The blue one" value="2" onPress={nothing} />);

    const style = StyleSheet.flatten(screen.getByRole('button').props.style) ?? {};

    expect(style.minHeight).toBeGreaterThanOrEqual(SMALLEST_TAP);
    expect(style.height).toBeUndefined();
  });
});
