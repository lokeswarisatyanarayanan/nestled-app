import React, { useState } from 'react';

import type { Level } from '@/features/groceries/components/levelAppearance';
import { LevelPicker, LevelPickerHeader } from '@/features/groceries/components/LevelPicker';
import { SectionHeading } from '@/library/design/components/foundation/SectionHeading';
import { ListRow } from '@/library/design/components/rows/ListRow';
import { TickRow } from '@/library/design/components/rows/TickRow';
import { formatMoney } from '@/library/money/formatMoney';

import type { GallerySectionProps } from '../galleryTypes';

const doNothing = () => undefined;

export function RowsSection({ componentState }: GallerySectionProps) {
  const [coffeeIsTicked, setCoffeeIsTicked] = useState(false);
  const [milkIsTicked, setMilkIsTicked] = useState(true);
  const [riceLevel, setRiceLevel] = useState<Level>('plenty');
  const [oilLevel, setOilLevel] = useState<Level>('low');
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
        face={{ initial: 'D', tone: 'fine' }}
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
      <LevelPickerHeader />
      <LevelPicker itemName="Rice" value={riceLevel} onChange={setRiceLevel} />
      <LevelPicker itemName="Olive oil" value={oilLevel} onChange={setOilLevel} />
    </>
  );
}
