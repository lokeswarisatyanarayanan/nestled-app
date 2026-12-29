import React from 'react';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { Page } from '@/library/design/components/foundation/Page';
import { Section } from '@/library/design/components/foundation/Section';
import { ScreenHeader } from '@/library/design/components/navigation/ScreenHeader';
import { ListRow } from '@/library/design/components/rows/ListRow';

import { useEditKitchenScreen } from './useEditKitchenScreen';
import { AddToListField } from '../../components/addToList/AddToListField';

export function EditKitchenScreen() {
  const editKitchen = useEditKitchenScreen();

  return (
    <Page
      header={
        <ScreenHeader title="Edit kitchen" back={{ label: 'Back', onPress: editKitchen.goBack }} />
      }
    >
      <AddToListField label="Add to the kitchen" target="kitchen" />
      {editKitchen.sections.length > 0 ? (
        <NestledText variant="body">
          What you always keep. Remove what you no longer buy.
        </NestledText>
      ) : null}
      {editKitchen.sections.map(section => (
        <Section key={section.title} title={section.title}>
          {section.rows.map(row => (
            <ListRow
              key={row.id}
              title={row.name}
              action={{
                label: 'Remove',
                accessibilityLabel: `Remove ${row.name} from the kitchen`,
                tone: 'needsYou',
                onPress: row.remove,
              }}
            />
          ))}
        </Section>
      ))}
    </Page>
  );
}
