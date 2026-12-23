const PAISE_IN_ONE_RUPEE = 100;
const RUPEE_SIGN = '₹';

function groupIndianDigits(digits: string): string {
  if (digits.length <= 3) return digits;
  const lastThree = digits.slice(-3);
  const leading = digits.slice(0, -3);
  const groupedLeading = leading.replace(/\B(?=(\d{2})+(?!\d))/g, ',');
  return `${groupedLeading},${lastThree}`;
}

export function formatRupeeDigits(wholeRupees: number): string {
  return groupIndianDigits(String(Math.abs(Math.trunc(wholeRupees))));
}

export function formatMoney(amountPaise: number): string {
  if (!Number.isInteger(amountPaise)) {
    throw new Error('Money is stored as whole paise');
  }
  const sign = amountPaise < 0 ? '-' : '';
  const absolutePaise = Math.abs(amountPaise);
  const rupees = Math.floor(absolutePaise / PAISE_IN_ONE_RUPEE);
  const paise = absolutePaise % PAISE_IN_ONE_RUPEE;
  const paiseText = paise === 0 ? '' : `.${String(paise).padStart(2, '0')}`;
  return `${sign}${RUPEE_SIGN}${formatRupeeDigits(rupees)}${paiseText}`;
}
