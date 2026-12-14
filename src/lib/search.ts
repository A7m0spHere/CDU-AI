export function normalizeQuery(text: string) {
  return text.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim()
    .replace(/(\p{Script=Han}) | (?=\p{Script=Han})/gu, '$1');
}

export interface SearchEntry {
  type: string;
  title: string;
  description: string;
  href: string;
  keywords: string;
  aliases?: string[];
}

export function searchScore(entry: SearchEntry, query: string): number {
  const title = normalizeQuery(entry.title);
  if (title === query) return 6;
  if (title.startsWith(query)) return 5;
  if (entry.aliases?.some(alias => normalizeQuery(alias) === query)) return 4;
  if (title.includes(query)) return 3;
  if (normalizeQuery(entry.keywords).includes(query)) return 2;
  if (normalizeQuery(entry.description).includes(query) || normalizeQuery(entry.type).includes(query)) return 1;
  return 0;
}
