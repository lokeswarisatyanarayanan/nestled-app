import React, { useState } from 'react';

import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { LevelButtons, type PressedLevel } from '@/library/design/components/inputs/LevelButtons';
import { ListRow } from '@/library/design/components/rows/ListRow';
import { TickRow } from '@/library/design/components/rows/TickRow';
import { formatMoney } from '@/library/money/formatMoney';

import type { GallerySectionProps } from '../galleryTypes';

const doNothing = () => undefined;

export function RowsSection({ componentState }: GallerySectionProps) {
  const [coffeeIsTicked, setCoffeeIsTicked] = useState(false);
  const [milkIsTicked, setMilkIsTicked] = useState(true);
  const [riceLevel, setRiceLevel] = useState<PressedLevel | null>(null);
  const [oilLevel, setOilLevel] = useState<PressedLevel | null>('low');
  const isDisabled = componentState === 'disabled';

  return (
    <>
      <SectionHeading text="Tick rows" />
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
      <SectionHeading text="List rows" />
      <ListRow
        title="Groceries"
        subtitle="Dev paid"
        value={formatMoney(184050)}
        face={{ initial: 'D', tone: 'ink' }}
        showsMore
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
      <SectionHeading text="Levels" />
      <LevelButtons itemName="Rice" value={riceLevel} onChange={setRiceLevel} />
      <LevelButtons itemName="Olive oil" value={oilLevel} onChange={setOilLevel} />
    </>
  );
}
