import React from 'react';

import { NestledText } from '@/library/design/components/foundation/NestledText';

interface ParagraphProps {
  text: string;
}

export function Paragraph({ text }: ParagraphProps) {
  return <NestledText variant="note">{text}</NestledText>;
}
