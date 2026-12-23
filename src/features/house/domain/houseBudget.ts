import { formatMoney } from '@/library/money/formatMoney';

export const BUDGET_CHOICES_PAISE = [500000, 800000, 1000000, 1500000];

export interface BudgetChoice {
  key: string;
  label: string;
  selected: boolean;
}

export function isBudgetChoice(monthlyBudgetPaise: number): boolean {
  return BUDGET_CHOICES_PAISE.includes(monthlyBudgetPaise);
}

export function budgetChoicesFor(monthlyBudgetPaise: number): BudgetChoice[] {
  return BUDGET_CHOICES_PAISE.map(choice => ({
    key: String(choice),
    label: formatMoney(choice),
    selected: choice === monthlyBudgetPaise,
  }));
}
