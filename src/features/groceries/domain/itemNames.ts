export function tidyItemName(name: string): string {
  return name.normalize('NFC').trim().replace(/\s+/g, ' ');
}

export function normaliseItemName(name: string): string {
  return tidyItemName(name).toLocaleLowerCase();
}

function safeInDocumentId(text: string): string {
  return text.replace(/%/g, '%25').replace(/\//g, '%2F');
}

export function houseItemId(familyId: string, name: string): string {
  return `${familyId}_${safeInDocumentId(normaliseItemName(name))}`;
}

export function isSameItemName(first: string, second: string): boolean {
  return normaliseItemName(first) === normaliseItemName(second);
}

export function hasItemName(names: string[], name: string): boolean {
  return names.some(existingName => isSameItemName(existingName, name));
}

export function withoutRepeatedNames(names: string[]): string[] {
  const seen = new Set<string>();
  return names.filter(name => {
    const normalisedName = normaliseItemName(name);
    if (normalisedName === '' || seen.has(normalisedName)) return false;
    seen.add(normalisedName);
    return true;
  });
}
