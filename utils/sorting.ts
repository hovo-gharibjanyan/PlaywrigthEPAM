/** Helpers that build the expected order of a list so it can be compared with what the UI shows. */

const collator = new Intl.Collator('en', { sensitivity: 'base' });

export const sortedStrings = (values: string[], direction: 'asc' | 'desc'): string[] => {
  const sorted = [...values].sort(collator.compare);
  return direction === 'asc' ? sorted : sorted.reverse();
};

export const sortedNumbers = (values: number[], direction: 'asc' | 'desc'): number[] =>
  [...values].sort((a, b) => (direction === 'asc' ? a - b : b - a));
