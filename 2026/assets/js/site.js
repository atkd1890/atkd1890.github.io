// On every page: theme switch, find box, keyboard shortcuts. The pages work without it; what needs it
// stays hidden until the theme script puts class "js" on <html>.
import { SEARCH_MIN, createSequencer, matches, nextTheme, searchRows, step } from './core.js';

const root = document.documentElement;
const dark = matchMedia('(prefers-color-scheme: dark)');
const findBox = /** @type {HTMLDialogElement} */ (document.getElementById('find'));
const keysBox = /** @type {HTMLDialogElement} */ (document.getElementById('keys'));
const input = /** @type {HTMLInputElement} */ (findBox.querySelector('input'));
const none = /** @type {HTMLElement} */ (findBox.querySelector('[data-out="none"]'));

/** @param {string} group */
const listOf = (group) => /** @type {HTMLElement} */ (findBox.querySelector(`[data-group="${group}"] ul`));

const shownTheme = () => /** @type {'light'|'dark'} */ (root.dataset.theme || (dark.matches ? 'dark' : 'light'));

/** Tells the switch which theme is on. */
function markTheme() {
  for (const b of document.querySelectorAll('.tb [data-act]'))
    b.setAttribute('aria-pressed', String(b.getAttribute('data-act') === shownTheme()));
}
markTheme();
dark.addEventListener('change', markTheme);

/** Puts a choice on <html>, where main.css reads it, and keeps it for the next visit. @param {'theme'|'projects'} name @param {string} value */
function choose(name, value) {
  root.dataset[name] = value;
  try {
    localStorage.setItem(name, value);
  } catch {
    // Storage blocked (private mode): the choice lasts until the page is left.
  }
}

/** @param {'light'|'dark'} next */
function setTheme(next) {
  choose('theme', next);
  markTheme();
}

/** Tells the switch of the projects page which view is on. */
function markView() {
  for (const b of document.querySelectorAll('.vw [data-act]'))
    b.setAttribute('aria-pressed', String(b.getAttribute('data-act') === (root.dataset.projects ?? 'timeline')));
}
markView();

/** The same page in the next language. */
function nextLanguage() {
  const links = /** @type {HTMLAnchorElement[]} */ ([...document.querySelectorAll('.lang a')]);
  const at = links.findIndex((a) => a.getAttribute('aria-current'));
  location.href = links[step(at, 1, links.length)].href;
}

/** @param {{href: string, label: string, hint?: string, detail?: string}} row */
function rowOf({ href, label, hint = '', detail }) {
  const li = document.createElement('li');
  const a = document.createElement('a');
  const name = document.createElement('span');
  const right = document.createElement('span');
  a.href = href;
  name.textContent = label;
  right.className = 'm';
  right.textContent = hint;
  if (detail) {
    const small = document.createElement('small');
    small.textContent = detail;
    name.append(small);
  }
  a.append(name, right);
  li.append(a);
  return li;
}

/** Show rows whose name has the query. Rows with data-more are only shown once something is typed. */
function filterRows() {
  const query = input.value.trim();
  for (const section of findBox.querySelectorAll('section')) {
    const rows = [...section.querySelectorAll('li')];
    // Rows of the text group come from the search, which has already matched them.
    if (section.dataset.group !== 'text')
      for (const li of rows) {
        const label = li.querySelector('span')?.textContent ?? '';
        li.hidden = !matches(label, query) || (!query && li.hasAttribute('data-more'));
      }
    section.hidden = rows.every((li) => li.hidden);
  }
  none.hidden = choices().length > 0;
}

/** What can be chosen now: links, and the buttons of the action group. */
const choices = () =>
  /** @type {HTMLElement[]} */ ([...findBox.querySelectorAll('section:not([hidden]) li:not([hidden]) > *')]);

/** The other posts of the site: one small file, loaded when the box first opens. @type {Promise<void>|null} */
let allPosts = null;
async function loadPosts() {
  const res = await fetch(findBox.dataset.posts ?? '');
  for (const post of await res.json()) {
    const li = rowOf(post);
    li.setAttribute('data-more', '');
    listOf('posts').append(li);
  }
  filterRows();
}

/** Pagefind, built at deploy, loaded on the first real query. @type {Promise<any>|null} */
let pagefind = null;
let failures = 0;
let asked = 0;
async function searchText() {
  const mine = asked;
  const query = input.value.trim();
  if (query.length < SEARCH_MIN) return;
  // Relative to this file, so it also works in the yearly copies under /YYYY/.
  const url = new URL('../../pagefind/pagefind.js', import.meta.url);
  // Browsers may remember a module that failed to load; a new address makes them ask again.
  if (failures) url.search = `retry=${failures}`;
  const loading = (pagefind ??= import(url.href).then(async (pf) => {
    await pf.options({ baseUrl: new URL('../../', import.meta.url).pathname });
    return pf;
  }));
  try {
    const found = await (await loading).debouncedSearch(query, {}, 150);
    if (!found || mine !== asked) return; // a newer query took over
    const hits = await Promise.all(found.results.slice(0, 5).map((/** @type {any} */ r) => r.data()));
    if (mine !== asked) return;
    listOf('text').replaceChildren(...searchRows(hits).map(rowOf));
    filterRows();
  } catch {
    // No index (local `npm start`) or offline: names are still found, and the next query tries again.
    if (pagefind === loading) {
      pagefind = null;
      failures++;
    }
  }
}

/** Empties the text hits; a search still under way must not fill them again. */
function clearText() {
  asked++;
  listOf('text').replaceChildren();
  filterRows();
}

function openFind() {
  keysBox.close();
  if (findBox.open) return;
  input.value = '';
  clearText();
  findBox.showModal();
  input.focus();
  allPosts ??= loadPosts().catch(() => {
    allPosts = null; // Offline: try again next time.
  });
}

function openKeys() {
  keysBox.showModal();
}

input.addEventListener('input', () => {
  clearText();
  searchText();
});

// Arrows walk through the box and the visible rows; Enter in the box opens the first row.
findBox.addEventListener('keydown', (e) => {
  const rows = choices();
  if (e.key === 'Enter' && e.target === input && !e.isComposing) {
    e.preventDefault();
    rows[0]?.click();
  } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    const stops = [input, ...rows];
    const at = stops.indexOf(/** @type {any} */ (document.activeElement));
    stops[step(at, e.key === 'ArrowDown' ? 1 : -1, stops.length)].focus();
  }
});

document.addEventListener('click', (e) => {
  const target = /** @type {Element} */ (e.target);
  // A click beside the box closes it.
  if (target === findBox || target === keysBox) return /** @type {HTMLDialogElement} */ (target).close();
  const link = target.closest('a, button');
  if (!link) return;
  const act = link.getAttribute('data-act');
  if (link.getAttribute('href') === '#find') {
    e.preventDefault();
    openFind();
  } else if (act === 'theme' || act === 'lang') {
    e.preventDefault();
    findBox.close();
    if (act === 'theme') setTheme(nextTheme(shownTheme()));
    else nextLanguage();
  } else if (act === 'light' || act === 'dark') setTheme(act);
  else if (act === 'timeline' || act === 'cards') {
    choose('projects', act);
    markView();
  } else if (findBox.contains(link)) findBox.close(); // the link may lead to this very page
});

const shortcut = createSequencer({ 'g h': 'home', 'g b': 'posts', '/': 'find', '?': 'keys' });

document.addEventListener('keydown', (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    if (findBox.open) findBox.close();
    else openFind();
    return;
  }
  const target = /** @type {HTMLElement} */ (e.target);
  const typing = target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName);
  if (e.metaKey || e.ctrlKey || e.altKey || typing || findBox.open || keysBox.open) return;
  const action = shortcut(e.key, e.timeStamp);
  if (!action) return;
  e.preventDefault();
  const home = root.dataset.home ?? '/';
  if (action === 'home') location.href = home;
  else if (action === 'posts') location.href = `${home}posts/`;
  else if (action === 'find') openFind();
  else openKeys();
});
