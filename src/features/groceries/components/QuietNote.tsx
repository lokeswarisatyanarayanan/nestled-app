import React from 'react';

import { NestledText } from '@/library/design/components/foundation/NestledText';
import { useSurface } from '@/library/design/surface/useSurface';

interface QuietNoteProps {
  text: string;
}

export function QuietNote({ text }: QuietNoteProps) {
  const surface = useSurface();

  return (
    <NestledText variant="note" color={surface.muted}>
      {text}
    </NestledText>
  );
}
