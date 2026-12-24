import React from 'react';

import { useRouter } from 'expo-router';

import { AddField } from '@/library/design/components/inputs/AddField';

import type { AddTarget } from '../../domain/addPage';
import { groceryRoutes } from '../../routes';

export interface AddToListFieldProps {
  label?: string;
  target?: AddTarget;
}

export function AddToListField({ label = 'Add something', target = 'list' }: AddToListFieldProps) {
  const router = useRouter();

  return <AddField label={label} onPress={() => router.push(groceryRoutes.add(target))} />;
}
