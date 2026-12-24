import { tokens } from './tokens';

const { corner } = tokens;

export const radius = {
  none: 0,
  small: 5,
  lcd: 8,
  boxButton: 10,
  field: corner.default,
  box: corner.default,
  button: corner.default,
  card: corner.card,
  sheet: corner.sheet,
  keypad: corner.card,
  chip: corner.chip,
  pill: 999,
};
