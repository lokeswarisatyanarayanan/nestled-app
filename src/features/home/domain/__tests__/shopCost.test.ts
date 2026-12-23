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
  it('saves the groceries and logs the bill with what was bought', async () => {
    const finishGroceries = jest.fn(async () => undefined);
    const logBill = jest.fn(async () => undefined);

    await finishShop({ amountPaise: 64000, thingsBought: 3, finishGroceries, logBill });

    expect(finishGroceries).toHaveBeenCalledTimes(1);
    expect(logBill).toHaveBeenCalledWith({ amountPaise: 64000, thingsBought: 3 });
  });

  it('logs no bill when no cost was typed', async () => {
    const logBill = jest.fn();

    await finishShop({
      amountPaise: 0,
      thingsBought: 2,
      finishGroceries: async () => undefined,
      logBill,
    });

    expect(logBill).not.toHaveBeenCalled();
  });

  it('logs the bill without waiting for the server to save the groceries', () => {
    const logBill = jest.fn(async () => undefined);
    const neverAnswers = () => new Promise<void>(() => undefined);

    void finishShop({
      amountPaise: 64000,
      thingsBought: 3,
      finishGroceries: neverAnswers,
      logBill,
    });

    expect(logBill).toHaveBeenCalledWith({ amountPaise: 64000, thingsBought: 3 });
  });
});
