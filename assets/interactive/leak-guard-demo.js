// Leak guard demo in posts: type a sentence, see whether the guard would stop it. Mirrors the rules of
// lib/leak-guard.js on a FAKE denylist. The page already shows the result for the example sentence
// (lib/views/leak-guard-demo.js), this module only updates it.

/** @typedef {{kind: 'deny'|'repo', value: string}} Rule */

const fold = (/** @type {string} */ s) =>
  s
    .normalize('NFD')
    .replace(/\p{Mn}/gu, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase();
const esc = (/** @type {string} */ s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Numbers of the rules a sentence breaks: denylist entries match anywhere, repo names as whole words. @param {string} text @param {Rule[]} rules */
export const brokenRules = (text, rules) =>
  rules.flatMap(({ kind, value }, i) => {
    const pattern = esc(fold(value));
    const re = new RegExp(kind === 'repo' ? `(?<![a-z0-9_.-])${pattern}(?![a-z0-9_-])` : pattern);
    return re.test(fold(text)) ? [i + 1] : [];
  });

if (typeof document !== 'undefined')
  for (const demo of /** @type {NodeListOf<HTMLElement>} */ (document.querySelectorAll('[data-leak-guard]'))) {
    const input = /** @type {HTMLInputElement} */ (demo.querySelector('input'));
    const verdict = /** @type {HTMLElement} */ (demo.querySelector('[data-out="verdict"]'));
    const why = /** @type {HTMLElement} */ (demo.querySelector('[data-out="why"]'));
    const rows = /** @type {HTMLElement[]} */ ([...demo.querySelectorAll('[data-kind]')]);
    const rules = rows.map((r) => ({
      kind: /** @type {Rule['kind']} */ (r.dataset.kind),
      value: r.lastElementChild?.textContent ?? '',
    }));
    const t = JSON.parse(demo.dataset.leakGuard ?? '{}');
    input.addEventListener('input', () => {
      const hits = brokenRules(input.value, rules);
      verdict.className = `tg ${hits.length ? 'q3' : 'q8'}`;
      verdict.textContent = hits.length ? t.blocked : t.clean;
      why.textContent = hits.length ? `${hits.map((n) => t.rules[n - 1]).join(t.comma)}${t.stop}` : t.cleanText;
    });
  }
