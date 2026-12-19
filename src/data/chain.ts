import { getCollection } from 'astro:content';

// Decorative "block hash": a short FNV-1a hash of the block's title and year.
export function blockHash(s: string): string {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return '0x' + (h >>> 0).toString(16).padStart(8, '0');
}

export async function getChain() {
  const entries = (await getCollection('blocks')).sort((a, b) => a.data.height - b.data.height);
  return entries.map((entry, i) => {
    const hash = blockHash(entry.data.title + entry.data.year);
    const prev = i === 0 ? '0x00000000' : blockHash(entries[i - 1].data.title + entries[i - 1].data.year);
    return { entry, slug: entry.id.replace(/^\d+-/, ''), hash, prev };
  });
}
