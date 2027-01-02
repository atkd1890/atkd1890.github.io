// Logic of the find box, the filters and the shortcuts. No DOM: tested with node:test.

/** @typedef {{url: string, meta?: {title?: string}, excerpt?: string}} SearchHit Pagefind result data */

/** Lower case without accents, so "du an" finds "Dự án". @param {string} s */
export const fold = (s) =>
  s
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();

/** @param {string} label @param {string} query */
export const matches = (label, query) => fold(label).includes(fold(query.trim()));

/** Move a selection index with wrap-around. @param {number} i @param {number} delta @param {number} n */
export const step = (i, delta, n) => (n === 0 ? -1 : (((i + delta) % n) + n) % n);

/**
 * Two-key sequences ("g h") and single keys ("/", "?"). Feed keys one by one;
 * returns the bound action or null. A sequence expires after `timeout` ms.
 * @param {Record<string, string>} bindings e.g. {"g h": "home", "/": "find"}
 * @param {number} [timeout]
 */
export function createSequencer(bindings, timeout = 1000) {
  /** @type {string|null} */
  let pending = null;
  let at = 0;
  const prefixes = new Set(
    Object.keys(bindings)
      .filter((k) => k.includes(' '))
      .map((k) => k.split(' ')[0]),
  );
  /** @param {string} key @param {number} now */
  return (key, now) => {
    const action = pending && now - at <= timeout ? bindings[`${pending} ${key}`] : undefined;
    pending = null;
    if (action) return action;
    if (bindings[key]) return bindings[key];
    if (prefixes.has(key)) {
      pending = key;
      at = now;
    }
    return null;
  };
}

/** @param {'light'|'dark'} current */
export const nextTheme = (current) => (current === 'dark' ? 'light' : 'dark');

/** Shortest query that searches the text of posts. */
export const SEARCH_MIN = 2;

/** Pagefind hits as rows of the find box; the excerpt becomes plain text. @param {SearchHit[]} hits */
export const searchRows = (hits) =>
  hits.map((hit) => ({
    href: hit.url,
    label: hit.meta?.title || hit.url,
    detail: (hit.excerpt ?? '')
      .replace(/<[^>]*>/g, '')
      .replace(/&#39;/g, "'")
      .replace(/&quot;/g, '"')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
      .replace(/&amp;/g, '&'),
  }));
