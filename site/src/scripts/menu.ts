/* Branch switching (shared by the signature cards and the menu panel) and
   menu search. The chosen branch is remembered for the next visit. */
const TYPE: Record<string, string> = {
  'abu-tig-marina': 'gouna', mivida: 'cairo', 'the-driive': 'kiosk', 'o-west': 'kiosk', 'west-el-balad': 'downtown',
};
const KEY = 'dd-branch';

export function initMenu() {
  const select = document.querySelector<HTMLSelectElement>('[data-branch-select]');
  const btns = [...document.querySelectorAll<HTMLButtonElement>('[data-branch-btn]')];
  const types = [...document.querySelectorAll<HTMLElement>('[data-menu-type]')];
  const cats = [...document.querySelectorAll<HTMLElement>('[data-cats]')];
  const search = document.querySelector<HTMLInputElement>('[data-menu-search]');
  const empty = document.querySelector<HTMLElement>('[data-menu-empty]');
  const full = document.querySelector<HTMLAnchorElement>('[data-full-menu]');
  const body = document.querySelector<HTMLElement>('[data-menu-body]');
  const sigs = [...document.querySelectorAll<HTMLElement>('.sig')];

  function setBranch(id: string, remember = true) {
    if (!TYPE[id]) id = 'mivida';
    const type = TYPE[id];
    if (select) select.value = id;
    for (const b of btns) b.setAttribute('aria-pressed', String(b.dataset.branchBtn === id));
    for (const t of types) t.hidden = t.dataset.menuType !== type;
    for (const c of cats) c.hidden = c.dataset.cats !== type;
    if (full) full.href = `/menu/${id}/`;
    for (const s of sigs) {
      const prices = JSON.parse(s.dataset.prices || '{}');
      const kinds = JSON.parse(s.dataset.kinds || '{}');
      const p = s.querySelector<HTMLElement>('[data-price]');
      const k = s.querySelector<HTMLElement>('[data-kind]');
      if (p) p.textContent = prices[id] ? `from ${prices[id]}` : 'not at this branch';
      if (k) k.textContent = kinds[id] || '';
    }
    if (remember) try { localStorage.setItem(KEY, id); } catch {}
    filter();
  }

  function filter() {
    const q = (search?.value || '').trim().toLowerCase();
    const visible = types.find((t) => !t.hidden);
    if (!visible) return;
    let shown = 0;
    for (const sec of visible.querySelectorAll<HTMLElement>('[data-menu-section]')) {
      let n = 0;
      for (const it of sec.querySelectorAll<HTMLElement>('[data-menu-item]')) {
        const hit = !q || (it.dataset.search || '').includes(q);
        it.hidden = !hit;
        if (hit) n++;
      }
      sec.hidden = n === 0;
      shown += n;
    }
    if (empty) empty.hidden = shown > 0;
  }

  select?.addEventListener('change', () => setBranch(select.value));
  btns.forEach((b) => b.addEventListener('click', () => setBranch(b.dataset.branchBtn!)));
  search?.addEventListener('input', filter);

  // category chips scroll inside the panel instead of jumping the page
  for (const c of cats) c.addEventListener('click', (e) => {
    const a = (e.target as HTMLElement).closest('a');
    if (!a || !body) return;
    e.preventDefault();
    const target = body.querySelector<HTMLElement>(a.getAttribute('href')!);
    if (target) body.scrollTo({ top: target.offsetTop - body.offsetTop - 8 });
  });

  let saved = 'mivida';
  try { saved = localStorage.getItem(KEY) || 'mivida'; } catch {}
  setBranch(saved, false);
}
