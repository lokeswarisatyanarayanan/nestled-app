export type GreetingWord = 'Morning' | 'Afternoon' | 'Evening';

const MORNING_STARTS_AT_HOUR = 5;
const AFTERNOON_STARTS_AT_HOUR = 12;
const EVENING_STARTS_AT_HOUR = 17;

export function greetingWordAt(date: Date): GreetingWord {
  const hour = date.getHours();

  if (hour >= MORNING_STARTS_AT_HOUR && hour < AFTERNOON_STARTS_AT_HOUR) return 'Morning';
  if (hour >= AFTERNOON_STARTS_AT_HOUR && hour < EVENING_STARTS_AT_HOUR) return 'Afternoon';
  return 'Evening';
}
