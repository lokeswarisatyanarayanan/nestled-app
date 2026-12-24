import React from 'react';

import { Page } from '@/library/design/components/foundation/Page';
import { Section } from '@/library/design/components/foundation/Section';
import { AddSearchField } from '@/library/design/components/inputs/AddSearchField';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useAddScreen } from './useAddScreen';
import { OftenBoughtChips } from '../../components/addToList/OftenBoughtChips';

export function AddScreen() {
  const add = useAddScreen();

  return (
    <Page
      surface={add.surface}
      contentStartsWith="section"
      header={
        <AddSearchField
          label={add.fieldLabel}
          value={add.query}
          placeholder="Milk, anything"
          leaveWord={add.leaveWord}
          onChangeText={add.setQuery}
          onSubmit={add.addTyped}
          onLeave={add.leave}
        />
      }
    >
      {add.isSearching ? (
        <Section>
          {add.rows.map(row => (
            <ListRow
              key={row.key}
              title={row.title}
              value={row.alreadyThere ?? undefined}
              showsPlus={Boolean(row.onAdd)}
              onPress={row.onAdd}
              accessibilityHint={row.onAdd ? 'Adds it' : undefined}
            />
          ))}
        </Section>
      ) : (
        <>
          {add.added.length > 0 ? (
            <Section title={add.addedHeading}>
              {add.added.map(item => (
                <ListRow
                  key={item.name}
                  title={item.name}
                  action={{
                    label: 'Undo',
                    accessibilityLabel: `Take ${item.name} off again`,
                    onPress: item.undo,
                  }}
                />
              ))}
            </Section>
          ) : null}
          <OftenBoughtChips names={add.oftenBought} onAdd={add.add} />
        </>
      )}
    </Page>
  );
}
