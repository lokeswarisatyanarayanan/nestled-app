import React from 'react';

import type { HouseFace } from '@/features/house';
import { Face } from '@/library/design/components/foundation/Face';
import { HeaderPill } from '@/library/design/components/navigation/HeaderPill';

interface HouseButtonProps {
  houseName: string;
  faces: HouseFace[];
  onOpenHouse: () => void;
  onLongPress?: () => void;
}

export function HouseButton({ houseName, faces, onOpenHouse, onLongPress }: HouseButtonProps) {
  return (
    <HeaderPill
      label={houseName}
      onPress={onOpenHouse}
      onLongPress={onLongPress}
      accessibilityLabel="Your house and settings"
      leading={faces.map(face => (
        <Face key={face.key} initial={face.initial} tone={face.tone} size="header" outlined />
      ))}
    />
  );
}
