import { shopBillFor } from '../shopBill';
import { halfOwedPaise } from '../split';

const SHOP = { entryId: 'shop', familyId: 'ours', paidById: 'mara', thingsBought: 4 };

describe('half of a shop', () => {
  it('is half of the cost', () => {
    expect(halfOwedPaise(124000)).toBe(62000);
  });

  it('rounds down when the cost is odd', () => {
    expect(halfOwedPaise(149901)).toBe(74950);
  });

  it('is nothing for no cost', () => {
    expect(halfOwedPaise(0)).toBe(0);
    expect(halfOwedPaise(-500)).toBe(0);
  });
});

describe('logging a shop bill', () => {
  it('is named by how much was bought, paid by the shopper and split half', () => {
    const bill = shopBillFor({ ...SHOP, amountPaise: 124000, isShared: true });

    expect(bill).toMatchObject({
      title: 'Shop, 4 things',
      amountPaise: 124000,
      paidById: 'mara',
      owedPaise: 62000,
      activityText: 'finished a shop',
      activityDetail: '₹1,240, split 50/50. Each half is ₹620.',
    });
  });

  it('owes nothing while the shopper lives alone', () => {
    const bill = shopBillFor({ ...SHOP, amountPaise: 124000, isShared: false });

    expect(bill.owedPaise).toBe(0);
    expect(bill.activityDetail).toBe('₹1,240, not shared.');
  });
});
