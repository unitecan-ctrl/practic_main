import { CASES } from '../_vars.js';

const dossier = document.getElementById('dossier');
const art = document.getElementById('dArt');
const fields = {
  num: document.getElementById('dNum'),
  cat: document.getElementById('dCat'),
  title: document.getElementById('dTitle'),
  desc: document.getElementById('dDesc'),
  metaLabel: document.getElementById('dMetaLabel'),
  metaValue: document.getElementById('dMetaValue')
};

document.querySelectorAll('.item').forEach((button) => {
  button.addEventListener('click', () => {
    const id = button.dataset.case;
    const entry = CASES[id];
    if (!entry || dossier.open) return;

    const data = { ...entry, num: `ДЕЛО № ${id.padStart(2, '0')}` };
    for (const [key, element] of Object.entries(fields)) {
      element.textContent = data[key];
    }
    art.src = button.querySelector('img').src;
    dossier.dataset.decor = entry.decor;
    dossier.showModal();
    dossier.scrollTop = 0;
    document.documentElement.classList.add('dialog-open');
  });
});
