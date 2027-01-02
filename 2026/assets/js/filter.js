// Filters of the home page (pins of the chip), of /posts/ (field and type), of /decisions/ (year and status)
// and of /releases/ (kind of project and year). Links to a folded month or decision open it, also on /decisions/devlog/.
// One choice per group; pressing it again shows everything. Home and the charts fade what does not match; lists hide it.
const main = /** @type {HTMLElement} */ (document.getElementById('main'));
const log = main.querySelector('.hid');

/** Class each group asks for. @type {{pick: string|null, ty: string|null, st: string|null}} */
const chosen = { pick: null, ty: null, st: null };
// The newest year of decisions and releases is chosen from the start.
const year = main.querySelector('button[data-act^="ty_"][aria-pressed="true"]')?.getAttribute('data-act');
if (year) chosen.ty = year.replace('ty_', 'y');

function apply() {
  const wanted = Object.values(chosen).filter((c) => c !== null);
  // A year only narrows the list to that year: its quiet days stay.
  const narrow = wanted.some((c) => !/^y\d{4}$/.test(c));
  const fits = (/** @type {Element} */ el) => wanted.every((c) => el.classList.contains(c));
  if (!log) {
    for (const el of main.querySelectorAll('.row')) el.classList.toggle('dim', !fits(el));
    return;
  }
  const hide = (/** @type {string} */ part, /** @type {(el: Element) => boolean} */ keep) => {
    for (const el of /** @type {NodeListOf<HTMLElement>} */ (log.querySelectorAll(part))) el.hidden = !keep(el);
  };
  for (const strip of /** @type {NodeListOf<HTMLElement>} */ (main.querySelectorAll('.yr')))
    strip.hidden = chosen.ty !== null && !strip.classList.contains(chosen.ty);
  hide('.it2', fits);
  hide('.day, .dgp', (part) => part.querySelector('.it2:not([hidden])') !== null);
  // A square is a day: it stays when something of that day is still listed.
  const listed = [...log.querySelectorAll('.day:not([hidden])')].map((day) => day.getAttribute('data-day'));
  for (const square of main.querySelectorAll('.hy [title]'))
    square.classList.toggle('dim', narrow && !listed.includes(square.getAttribute('data-day')));
  hide('.gp', (row) => !narrow && fits(row));
  hide('.sec', (month) => month.querySelector(':is(.day, .gp, .rc):not([hidden])') !== null);
  // What a filter finds is open to see; else the three newest months, as the page came.
  const months = /** @type {NodeListOf<HTMLDetailsElement>} */ (log.querySelectorAll('.fold:not([hidden])'));
  months.forEach((month, i) => (month.open = narrow || i < 3));
}

main.addEventListener('click', (e) => {
  const button = /** @type {Element} */ (e.target).closest('button[data-act]');
  const [, group, value] = button?.getAttribute('data-act')?.match(/^(pick|ty|st)_(.+)$/) ?? [];
  if (!button || !(group === 'pick' || group === 'ty' || group === 'st')) return;
  const name = group === 'ty' ? `y${value}` : value;
  chosen[group] = chosen[group] === name ? null : name;
  for (const b of main.querySelectorAll(`button[data-act^="${group}_"]`))
    b.setAttribute('aria-pressed', String(b === button && chosen[group] !== null));
  apply();
});

/** A link to a month or a decision opens it; one that the filters hide brings everything back. @param {string} hash */
function reveal(hash) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return;
  if (log && target.hidden) showAll();
  if (target instanceof HTMLDetailsElement) target.open = true;
}

function showAll() {
  chosen.pick = chosen.ty = chosen.st = null;
  for (const b of main.querySelectorAll('.fl button[data-act]')) b.setAttribute('aria-pressed', 'false');
  apply();
}

if (year) apply();
// Before the browser scrolls there, and again on a month the reader has closed since.
addEventListener('click', (e) => {
  const a = e.target instanceof Element ? e.target.closest('a[href^="#"]') : null;
  if (a) reveal(a.getAttribute('href') ?? '');
});
const arrive = () => {
  if (!location.hash) return;
  reveal(location.hash);
  if (log) document.getElementById(location.hash.slice(1))?.scrollIntoView();
};
addEventListener('hashchange', arrive);
arrive();
