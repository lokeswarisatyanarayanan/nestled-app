export function countThings(count: number): string {
  return count === 1 ? '1 thing' : `${count} things`;
}

export function capitaliseFirstLetter(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
