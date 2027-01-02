// /api/: pick an endpoint, see the first lines of its real answer.
const previews = JSON.parse(document.getElementById('previews')?.textContent ?? '[]');
const path = document.querySelector('[data-out="path"]');
const body = document.querySelector('[data-out="body"]');
const buttons = [...document.querySelectorAll('button[data-act^="ep_"]')];

buttons.forEach((button, i) =>
  button.addEventListener('click', () => {
    if (path) path.textContent = previews[i][0];
    if (body) body.textContent = previews[i][1];
    for (const b of buttons) b.setAttribute('aria-pressed', String(b === button));
  }),
);
