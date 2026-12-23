import React from 'react';
import { View } from 'react-native';

import { Stack } from '@/library/design/components/foundation/Stack';
import { AddField } from '@/library/design/components/inputs/AddField';

import { OftenBoughtChips } from './OftenBoughtChips';
import { SuggestionRow } from './SuggestionRow';
import { useAddToListField } from './useAddToListField';

export interface AddToListFieldProps {
  label?: string;
  startsPicked?: boolean;
  aboveTabBar?: boolean;
  toastAboveButtons?: number;
  suggestsOftenBought?: boolean;
  onTypingChange?: (isTyping: boolean) => void;
}

export function AddToListField({
  label = 'Add something',
  startsPicked = false,
  aboveTabBar = false,
  toastAboveButtons = 0,
  suggestsOftenBought = false,
  onTypingChange,
}: AddToListFieldProps) {
  const field = useAddToListField({
    startsPicked,
    aboveTabBar,
    toastAboveButtons,
    suggestsOftenBought,
    onTypingChange,
  });
  const hasSuggestions = field.matches.length > 0 || Boolean(field.nameToAdd);

  return (
    <Stack gap="differentParts">
      <Stack gap="together">
        <AddField
          label={label}
          value={field.query}
          placeholder="Milk, anything"
          onChangeText={field.setQuery}
          onAdd={field.addTyped}
          onFocus={() => field.setIsFocused(true)}
          onBlur={() => field.setIsFocused(false)}
          addAccessibilityLabel="Add it to the list"
        />
        {hasSuggestions ? (
          <View>
            {field.matches.map(match => (
              <SuggestionRow
                key={match.name}
                title={match.name}
                subtitle={match.isOnList ? 'Already on the list' : undefined}
                accessibilityLabel={
                  match.isOnList ? `${match.name}, already on the list` : `Add ${match.name}`
                }
                onAdd={match.isOnList ? undefined : () => field.addName(match.name)}
              />
            ))}
            {field.nameToAdd ? (
              <SuggestionRow
                title={`Add “${field.nameToAdd}”`}
                subtitle="Something new"
                accessibilityLabel={`Add ${field.nameToAdd}, something new`}
                onAdd={field.addTyped}
              />
            ) : null}
          </View>
        ) : null}
      </Stack>
      <OftenBoughtChips names={field.oftenBought} onAdd={field.addName} />
    </Stack>
  );
}
