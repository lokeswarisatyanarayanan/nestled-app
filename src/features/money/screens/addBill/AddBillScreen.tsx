import React from 'react';

import { Section } from '@/library/design/components/foundation/Section';
import { Sheet } from '@/library/design/components/foundation/Sheet';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useAddBillScreen } from './useAddBillScreen';

export function AddBillScreen() {
  const addBill = useAddBillScreen();

  return (
    <Sheet title="Add a bill" onLeave={addBill.cancel}>
      <Section title="From a picture">
        <ListRow
          title="Choose a screenshot"
          subtitle="From any grocery or food app"
          onPress={addBill.chooseScreenshot}
        />
        <ListRow title="Take a photo" subtitle="Of a paper bill" onPress={addBill.takePhoto} />
      </Section>
      <Section title="By hand">
        <ListRow title="Type it" onPress={addBill.typeIt} />
      </Section>
      <Section title="Same as last month">
        {addBill.lastMonth.map(({ key, ...row }) => (
          <ListRow key={key} valueVariant="rowAmount" {...row} />
        ))}
      </Section>
    </Sheet>
  );
}
