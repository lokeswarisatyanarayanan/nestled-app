import { useRouter, type Href } from 'expo-router';

import { showToast } from '@/library/design/components/feedback/showToast';
import { formatMoney } from '@/library/money/formatMoney';
import {
  CameraNotAllowedError,
  getPicture,
  type PictureSource,
} from '@/library/picture/pictureClient';
import { useCurrentSession } from '@/library/session/useCurrentSession';

import { billsToRepeat, typedFromPaise } from '../../domain/billDraft';
import { useMoneyQueries } from '../../query/useMoneyQueries';
import { startBillDraft } from '../../state/billDraftStore';

const BILL_ROUTE = '/bill' as Href;
const READ_RECEIPT_ROUTE = '/read-receipt';
const CAMERA_NOT_ALLOWED = 'Allow the camera in Settings to take a photo.';
const COULD_NOT_OPEN = 'Could not open that. Try again.';

export function useAddBillScreen() {
  const router = useRouter();
  const { familyId } = useCurrentSession();
  const money = useMoneyQueries(familyId);

  const typeIt = (start: { title?: string; typed?: string } = {}) => {
    startBillDraft(start);
    router.push(BILL_ROUTE);
  };

  const readFrom = async (source: PictureSource) => {
    try {
      const uri = await getPicture(source);
      if (!uri) return;
      router.push({ pathname: READ_RECEIPT_ROUTE, params: { uri, from: source } } as Href);
    } catch (error) {
      showToast.error({
        title: error instanceof CameraNotAllowedError ? CAMERA_NOT_ALLOWED : COULD_NOT_OPEN,
      });
    }
  };

  return {
    chooseScreenshot: () => void readFrom('screenshot'),
    takePhoto: () => void readFrom('photo'),
    typeIt: () => typeIt(),
    lastMonth: billsToRepeat(money.entries).map(bill => ({
      key: bill.title,
      title: bill.title,
      value: formatMoney(bill.amountPaise),
      onPress: () => typeIt({ title: bill.title, typed: typedFromPaise(bill.amountPaise) }),
    })),
    cancel: () => router.back(),
  };
}
