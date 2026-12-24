import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Section } from '@/library/design/components/foundation/Section';
import { LevelPill } from '@/library/design/components/inputs/LevelPill';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { AddToListField } from '../../../components/addToList/AddToListField';
import type { Kitchen, KitchenRow } from '../useKitchenView';

function rowFor(row: KitchenRow) {
  return (
    <ListRow
      key={row.id}
      title={row.name}
      trailing={<LevelPill label={row.levelWord} tone={row.tone} />}
      accessibilityLabel={row.spokenLabel}
      sound="key"
      onPress={row.moveOn}
    />
  );
}

export function KitchenView({ kitchen }: { kitchen: Kitchen }) {
  if (kitchen.hasFailed) {
    return (
      <>
        <ErrorNote text="Could not load the kitchen. Check your signal." />
        <NestledButton
          label="Try again"
          variant="outlined"
          size="medium"
          onPress={kitchen.tryAgain}
        />
      </>
    );
  }

  if (kitchen.isEmpty) {
    return (
      <>
        <NestledText variant="body">Nothing here yet. Add what you always keep.</NestledText>
        <AddToListField label="Add to the kitchen" target="kitchen" />
      </>
    );
  }

  return (
    <>
      <NestledText variant="body">Tap to change. Low and out go on the list.</NestledText>
      <Section title="Running out">{kitchen.runningOutRows.map(rowFor)}</Section>
      <Section title="Fine">{kitchen.fineRows.map(rowFor)}</Section>
    </>
  );
}
