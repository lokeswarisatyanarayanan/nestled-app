import React from 'react';

import { ButtonRow } from '@/library/design/components/actions/ButtonRow';
import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ListRow } from '@/library/design/components/rows/ListRow';

import type { ListScreenRow } from '../useListScreen';

interface ListRowsProps {
  rows: ListScreenRow[];
  onAddOneThing: () => void;
  onSweepAgain: () => void;
}

export function ListRows({ rows, onAddOneThing, onSweepAgain }: ListRowsProps) {
  return (
    <>
      {rows.map(row => (
        <ListRow
          key={row.id}
          title={row.title}
          subtitle={row.subtitle}
          subtitleTone={row.needsYou ? 'needsYou' : 'muted'}
          showsMore
          onPress={row.onPress}
        />
      ))}
      <ButtonRow>
        <NestledButton
          label="Add one thing"
          variant="outlined"
          size="medium"
          onPress={onAddOneThing}
        />
        <NestledButton
          label="Sweep again"
          variant="outlined"
          size="medium"
          onPress={onSweepAgain}
        />
      </ButtonRow>
    </>
  );
}
