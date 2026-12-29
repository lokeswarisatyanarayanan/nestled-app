function firstWordOf(name: string): string {
  return name.trim().toLocaleLowerCase().split(/\s+/)[0] ?? '';
}

function wordsOf(text: string): string[] {
  return text
    .toLocaleLowerCase()
    .split(/[^\p{L}\p{M}\p{N}]+/u)
    .filter(Boolean);
}

export function findItemInText(text: string, names: string[]): string | null {
  const words = new Set(wordsOf(text));
  return names.find(name => firstWordOf(name) !== '' && words.has(firstWordOf(name))) ?? null;
}
