import React, { useState } from 'react';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Section } from '@/library/design/components/foundation/Section';
import { LevelPill } from '@/library/design/components/inputs/LevelPill';
import { ListRow } from '@/library/design/components/rows/ListRow';
import { TickRow } from '@/library/design/components/rows/TickRow';
import { formatMoney } from '@/library/money/formatMoney';

import type { GallerySectionProps } from '../galleryTypes';

const doNothing = () => undefined;

export function RowsSection({ componentState }: GallerySectionProps) {
  const [coffeeIsTicked, setCoffeeIsTicked] = useState(false);
  const [milkIsTicked, setMilkIsTicked] = useState(true);
  const isDisabled = componentState === 'disabled';

  return (
    <>
      <Section title="Tick rows">
        <TickRow
          title="Coffee beans"
          subtitle="Dev added"
          checked={coffeeIsTicked}
          onToggle={isDisabled ? undefined : () => setCoffeeIsTicked(current => !current)}
        />
        <TickRow
          title="Milk"
          subtitle="Ran out yesterday"
          subtitleTone="needsYou"
          checked={milkIsTicked}
          strikeWhenChecked
          onToggle={isDisabled ? undefined : () => setMilkIsTicked(current => !current)}
        />
      </Section>
      <Section title="List rows">
        <ListRow
          title="Groceries"
          subtitle="Dev paid"
          value={formatMoney(184050)}
          face={{ initial: 'D', tone: 'ink' }}
          onPress={doNothing}
        />
        <ListRow
          title="Dish soap"
          subtitle="Out"
          subtitleTone="needsYou"
          action={{
            label: 'Undo',
            accessibilityLabel: 'Undo removing dish soap',
            onPress: doNothing,
          }}
        />
        <ListRow title="Birthday candles" struck size="compact" />
      </Section>
      <NestledText variant="heading">Levels</NestledText>
      <ListRow
        title="Rice"
        trailing={<LevelPill label="Fine" tone="fine" />}
        onPress={() => undefined}
      />
      <ListRow
        title="Olive oil"
        trailing={<LevelPill label="Out" tone="out" />}
        onPress={() => undefined}
      />
    </>
  );
}
