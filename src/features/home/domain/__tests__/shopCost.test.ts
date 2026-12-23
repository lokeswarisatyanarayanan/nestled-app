import { boughtTitle, costInPaise, finishShop, stayingLine, tidyCostTyping } from '../shopCost';

describe('shop cost', () => {
  it('keeps only digits and one dot while typing', () => {
    expect(tidyCostTyping('₹640')).toBe('640');
    expect(tidyCostTyping('₹12.5.09')).toBe('12.50');
    expect(tidyCostTyping('1234567890')).toBe('12345678');
  });

  it('turns rupees into whole paise', () => {
    expect(costInPaise('640')).toBe(64000);
    expect(costInPaise('12.5')).toBe(1250);
    expect(costInPaise('')).toBe(0);
    expect(costInPaise('.')).toBe(0);
  });

  it('words what was bought and what stays', () => {
    expect(boughtTitle(1)).toBe('thing bought');
    expect(boughtTitle(3)).toBe('things bought');
    expect(stayingLine([])).toBe('That was everything.');
    expect(stayingLine(['Bread'])).toBe('Bread stays on the list.');
    expect(stayingLine(['Bread', 'Birthday candles'])).toBe(
      'Bread, Birthday candles stay on the list.',
    );
  });
});

describe('finishing a shop', () => {
  it('saves the groceries first, then logs the bill with what was bought', async () => {
    const order: string[] = [];
    const finishGroceries = jest.fn(async () => {
      order.push('groceries');
      return 3;
    });
    const logBill = jest.fn(async () => {
      order.push('bill');
    });

    await expect(finishShop({ amountPaise: 64000, finishGroceries, logBill })).resolves.toBe(3);

    expect(order).toEqual(['groceries', 'bill']);
    expect(logBill).toHaveBeenCalledWith({ amountPaise: 64000, thingsBought: 3 });
  });

  it('logs no bill when no cost was typed', async () => {
    const logBill = jest.fn();

    await finishShop({ amountPaise: 0, finishGroceries: async () => 2, logBill });

    expect(logBill).not.toHaveBeenCalled();
  });

  it('logs no bill when saving the groceries fails', async () => {
    const logBill = jest.fn();
    const finishGroceries = jest.fn(async () => {
      throw new Error('offline');
    });

    await expect(finishShop({ amountPaise: 64000, finishGroceries, logBill })).rejects.toThrow();
    expect(logBill).not.toHaveBeenCalled();
  });
});
