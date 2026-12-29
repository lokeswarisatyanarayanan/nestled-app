import React from 'react';

import { NestledButton } from '@/library/design/components/actions/NestledButton';
import { MessageBox } from '@/library/design/components/boxes/MessageBox';
import { ErrorNote } from '@/library/design/components/feedback/ErrorNote';
import { Section } from '@/library/design/components/foundation/Section';
import { ListRow } from '@/library/design/components/rows/ListRow';
import { TickRow } from '@/library/design/components/rows/TickRow';

import { AddToListField } from '../../../components/addToList/AddToListField';
import type { ToGet, ToGetRow } from '../useToGetView';

interface ToGetViewProps {
  toGet: ToGet;
  onCheckKitchen: () => void;
}

function rowFor(row: ToGetRow, canTick: boolean) {
  if (!canTick) {
    return (
      <ListRow
        key={row.id}
        title={row.title}
        value={row.value}
        subtitle={row.subtitle}
        subtitleTone={row.needsYou ? 'needsYou' : 'muted'}
        onPress={row.open}
      />
    );
  }

  return (
    <TickRow
      key={row.id}
      title={row.title}
      value={row.value}
      subtitle={row.subtitle}
      subtitleTone={row.needsYou ? 'needsYou' : 'muted'}
      checked={row.isPicked}
      onToggle={row.toggle}
      onOpen={row.open}
    />
  );
}

function gotRowFor(row: ToGetRow, canTick: boolean) {
  if (!canTick) {
    return <ListRow key={row.id} title={row.title} value={row.value} size="compact" struck />;
  }

  return (
    <TickRow
      key={row.id}
      title={row.title}
      value={row.value}
      size="done"
      checked={row.isPicked}
      onToggle={row.toggle}
      strikeWhenChecked
    />
  );
}

export function ToGetView({ toGet, onCheckKitchen }: ToGetViewProps) {
  return (
    <>
      <AddToListField label={toGet.addLabel} />
      {toGet.hasFailed ? (
        <>
          <ErrorNote text="Could not load the list. Check your signal. You can still add something." />
          <NestledButton
            label="Try again"
            variant="outlined"
            size="medium"
            onPress={toGet.tryAgain}
          />
        </>
      ) : null}
      {toGet.shoppingNotice ? <MessageBox tone="ink" title={toGet.shoppingNotice} /> : null}
      {!toGet.hasFailed && toGet.isEmpty ? (
        <MessageBox
          title="Not sure what you need?"
          text="Walk round the kitchen and mark what is low."
        >
          <NestledButton
            label="Check the kitchen"
            variant="outlined"
            size="medium"
            onPress={onCheckKitchen}
          />
        </MessageBox>
      ) : null}
      <Section title="Just added">
        {toGet.justAddedRows.map(row => rowFor(row, toGet.canTick))}
      </Section>
      {toGet.sections.map(section => (
        <Section key={section.title} title={section.title}>
          {section.rows.map(row => rowFor(row, toGet.canTick))}
        </Section>
      ))}
      {toGet.got ? (
        <Section title={toGet.got.title}>
          {toGet.got.rows.map(row => gotRowFor(row, toGet.canTick))}
        </Section>
      ) : null}
      {toGet.otherWays ? (
        <Section title="Other ways">
          {toGet.otherWays.openBigView ? (
            <ListRow title="Big view for the shop" onPress={toGet.otherWays.openBigView} />
          ) : null}
          <ListRow title="Send on WhatsApp" onPress={toGet.otherWays.send} />
        </Section>
      ) : null}
    </>
  );
}
