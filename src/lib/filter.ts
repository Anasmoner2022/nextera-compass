import type { CatalogItem } from './catalog';

export type Filters = Partial<Record<
  'q' | 'official' | 'role' | 'language' | 'domain' | 'family' | 'duration' | 'status', string
>>;

const normalize = (text: string) => text.toLowerCase().replace(/[-–_/]+/g, ' ').trim();

export function catalogMatch(item: CatalogItem, filters: Filters) {
  const { q, official, role, language, domain, family, duration, status } = filters;
  if (official && item.official !== official) return false;
  if (role && (role === 'Core' ? item.role === 'Elective' : item.role !== role)) return false;
  if (language && item.language !== language) return false;
  if (domain && !item.domains.some(name => name === domain)) return false;
  if (family && item.family !== family) return false;
  if (duration && String(item.weeks) !== duration) return false;
  if (status && item.status !== status) return false;

  const query = q?.trim().toLowerCase();
  if (!query) return true;
  if (/^(c|go|shell)$/.test(query)) return item.language.toLowerCase() === query;
  if (/^(p\d+|opt-\d*)[ab]?$/.test(query)) return item.id.toLowerCase().startsWith(query);
  const text = normalize([
    item.id, item.slug, item.title, item.summary, item.language, item.family, ...item.domains, ...item.keywords,
  ].join(' '));
  return normalize(query).split(/\s+/).every(word => text.includes(word));
}
