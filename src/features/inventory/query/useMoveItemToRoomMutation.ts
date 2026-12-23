import { useMutation } from '@tanstack/react-query';

import { showToast } from '@/library/toast';

import { inventoryRepository } from '../data';
import type { RoomType } from '../domain';

export function useMoveItemToRoomMutation() {
  return useMutation({
    mutationFn: ({ itemId, room }: { itemId: string; room: RoomType }) =>
      inventoryRepository.updateItemRoom(itemId, room),
    onError: () =>
      showToast.error({ title: "Couldn't move that item", message: 'Please try again.' }),
  });
}
