import {
  countedNamesOf,
  deliveryFeePaiseIn,
  feeToSave,
  quantityIn,
  readReceipt,
  savedWordsFor,
  shopNameIn,
  thingsIn,
  totalPaiseIn,
  withThingToggled,
} from '../receipt';

const KNOWN = {
  names: ['Milk', 'Bread', 'Eggs', 'Paper Napkins', 'Rice'],
  keptNames: ['Milk', 'Bread', 'Eggs'],
};

const APP_SCREENSHOT = [
  '9:41',
  'QuickCart',
  'Order summary',
  'Milk 2 packets ₹112',
  'Brown Bread x1 ₹55',
  'Egg 6 pcs ₹84',
  'Paper Napkins ₹190',
  'Item total ₹441',
  'Delivery fee ₹45',
  'Grand total ₹486',
  'Paid via UPI',
];

describe('reading a receipt', () => {
  it('finds the shop, what was paid, the delivery fee and the things', () => {
    expect(readReceipt(APP_SCREENSHOT, KNOWN)).toEqual({
      whereFrom: 'QuickCart',
      amountPaise: 48600,
      deliveryFeePaise: 4500,
      things: [
        { name: 'Milk', quantity: '2 packets', isCounted: true },
        { name: 'Bread', quantity: '1', isCounted: true },
        { name: 'Eggs', quantity: '6 pcs', isCounted: true },
        { name: 'Paper Napkins', quantity: '', isCounted: false },
      ],
    });
  });

  it('gives up when there is no amount to trust', () => {
    expect(readReceipt(['Thank you', 'Come again'], KNOWN)).toBeNull();
    expect(readReceipt([], KNOWN)).toBeNull();
  });

  it('reads blocks that hold several lines', () => {
    expect(readReceipt(['Corner shop\nRice 1 kg 80.00\nTotal 80.00'], KNOWN)?.amountPaise).toBe(
      8000,
    );
  });
});

describe('what was paid', () => {
  it('prefers the grand total over the item total', () => {
    expect(totalPaiseIn(['Item total ₹441', 'Grand total ₹486'])).toBe(48600);
  });

  it('never takes a sub total, a saving or a discount as the total', () => {
    expect(totalPaiseIn(['Sub total 300', 'Total savings 50', 'Total 250'])).toBe(25000);
  });

  it('reads the amount from the next line when the label stands alone', () => {
    expect(totalPaiseIn(['Total', '₹1,240.50'])).toBe(124050);
  });

  it('falls back to the largest amount with a rupee sign or paise', () => {
    expect(totalPaiseIn(['Milk ₹56', 'Bread ₹40', '₹96'])).toBe(9600);
  });

  it('ignores phone numbers, dates, times and percentages', () => {
    expect(totalPaiseIn(['Call 9876543210', '12/08/2026 18:30', 'GST 5%'])).toBeNull();
  });

  it('reads Indian grouping', () => {
    expect(totalPaiseIn(['Total Rs. 1,24,000'])).toBe(12400000);
  });
});

describe('the rest of the receipt', () => {
  it('skips a free delivery', () => {
    expect(deliveryFeePaiseIn(['Free delivery', 'Total 80'])).toBe(0);
    expect(deliveryFeePaiseIn(['Delivery charge 30.00'])).toBe(3000);
  });

  it('takes the first line that reads like a name', () => {
    expect(shopNameIn(['9:41', 'Tax invoice', 'Sri Lakshmi Stores', 'Total 80'])).toBe(
      'Sri Lakshmi Stores',
    );
    expect(shopNameIn(['12345', 'Total 80'])).toBe('Shop');
  });

  it('reads how much of a thing', () => {
    expect(quantityIn('Milk 2 packets 112')).toBe('2 packets');
    expect(quantityIn('Bread x2')).toBe('2');
    expect(quantityIn('3 x Soap')).toBe('3');
    expect(quantityIn('Rice')).toBe('');
  });

  it('matches whole words only, so Rice is not found in Price', () => {
    expect(thingsIn(['Price list', 'Eggs 6'], KNOWN).map(thing => thing.name)).toEqual(['Eggs']);
  });

  it('ticks only what the house already keeps or wants', () => {
    const things = thingsIn(['Rice 1 kg', 'Milk'], KNOWN);

    expect(things).toEqual([
      { name: 'Rice', quantity: '1 kg', isCounted: false },
      { name: 'Milk', quantity: '', isCounted: true },
    ]);
  });
});

describe('checking the bill', () => {
  const things = [
    { name: 'Milk', quantity: '', isCounted: true },
    { name: 'Rice', quantity: '', isCounted: false },
  ];

  it('toggles one thing', () => {
    expect(countedNamesOf(withThingToggled(things, 'Rice'))).toEqual(['Milk', 'Rice']);
    expect(countedNamesOf(withThingToggled(things, 'Milk'))).toEqual([]);
  });

  it('says what was restocked', () => {
    expect(savedWordsFor(0)).toBe('Bill saved');
    expect(savedWordsFor(1)).toBe('Bill saved, 1 thing restocked');
    expect(savedWordsFor(3)).toBe('Bill saved, 3 things restocked');
  });

  it('keeps a delivery fee only for an online order', () => {
    expect(feeToSave('online', 4500)).toBe(4500);
    expect(feeToSave('shop', 4500)).toBe(0);
  });
});
