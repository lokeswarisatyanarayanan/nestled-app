interface TimestampLike {
  toDate: () => Date;
}

function isTimestampLike(value: unknown): value is TimestampLike {
  return typeof value === 'object' && value !== null && 'toDate' in value;
}

export function toDate(value: unknown): Date {
  if (value instanceof Date) return value;
  if (isTimestampLike(value)) return value.toDate();
  return new Date(value as string | number);
}
