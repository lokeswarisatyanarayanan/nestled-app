import React from 'react';

import { ThinBar } from '@/library/design/components/feedback/ThinBar';
import { Section } from '@/library/design/components/foundation/Section';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { Board } from '../useBoardScreen';

export function SetupSection({ rows }: { rows: Board['setupRows'] }) {
  return (
    <Section title="Finish setting up">
      {rows.map(row => (
        <ListRow key={row.title} title={row.title} value={row.value} onPress={row.onPress} />
      ))}
    </Section>
  );
}

export function ShoppingSection({ board }: { board: Board }) {
  return (
    <Section title="Shopping">
      <ListRow size="home" {...board.toGet} />
      <ListRow size="home" {...board.kitchen} />
    </Section>
  );
}

export function MoneySection({ board }: { board: Board }) {
  const { fraction, isOver, ...spent } = board.spent;

  return (
    <Section title="Money">
      <ListRow valueVariant="rowAmount" {...board.owes} />
      <ListRow
        size="home"
        {...spent}
        below={fraction === null ? undefined : <ThinBar fraction={fraction} isOver={isOver} />}
      />
    </Section>
  );
}
