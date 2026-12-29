export function normalizeQuery(text: string) {
  return text.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim()
    .replace(/(\p{Script=Han}) | (?=\p{Script=Han})/gu, '$1');
}

// 在去掉汉字两侧空格之前保留用户输入的分词，整句匹配始终优先。
export function parseSearchQuery(input: string, phrases: ReadonlySet<string>) {
  const text = normalizeQuery(input);
  // 已知任务的写法可以带空格，但不能因此扩大到只零散提到各个词的条目。
  if (phrases.has(text)) return { text, terms: [] };
  const words = input.normalize('NFKC').trim().toLowerCase().split(/\s+/);
  // 「做 PPT」等短语里的单字不应在长文中随意拼接匹配。
  const terms = words.length > 1 && words.every(word => word.length > 1) ? words : [];
  return { text, terms };
}

export function matchesAllTerms(terms: string[], fields: string[], aliases: string[]) {
  return terms.length > 0 && terms.every(term =>
    aliases.includes(term) || fields.some(field => field.includes(term)),
  );
}

export interface SearchEntry {
  type: string;
  title: string;
  description: string;
  href: string;
  keywords: string;
  aliases?: string[];
}

export function searchScore(entry: SearchEntry, query: string, terms: string[] = []): number {
  const title = normalizeQuery(entry.title);
  if (title === query) return 8;
  const aliases = entry.aliases?.map(normalizeQuery) ?? [];
  if (aliases.includes(query)) return 7;
  if (title.startsWith(query)) return 6;
  if (title.includes(query)) return 5;
  if (terms.length && terms.every(term => title.includes(term))) return 4;
  const keywords = normalizeQuery(entry.keywords);
  if (keywords.includes(query)) return 3;
  const description = normalizeQuery(entry.description);
  const type = normalizeQuery(entry.type);
  if (description.includes(query) || type.includes(query)) return 2;
  return matchesAllTerms(terms, [title, keywords, description, type], aliases) ? 1 : 0;
}
