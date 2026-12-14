/* Comportements communs à toutes les pages. Aucun framework, amélioration progressive. */

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const store = {
  get: (k: string) => {
    try {
      return localStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set: (k: string, v: string) => {
    try {
      localStorage.setItem(k, v);
    } catch {
      /* stockage indisponible : le choix ne sera pas mémorisé */
    }
  },
};

/* ---------- Thème clair / sombre ---------- */
const themeBtn = $<HTMLButtonElement>('[data-theme-toggle]');
function applyTheme(dark: boolean) {
  document.documentElement.dataset.theme = dark ? 'dark' : 'light';
  themeBtn?.setAttribute('aria-pressed', String(dark));
  themeBtn?.setAttribute('aria-label', dark ? 'Activer le thème clair' : 'Activer le thème sombre');
  $('meta[name="theme-color"]')?.setAttribute('content', dark ? '#08121b' : '#f1f4f7');
}
applyTheme(document.documentElement.dataset.theme === 'dark');
themeBtn?.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  applyTheme(dark);
  store.set('trillionx-theme', dark ? 'dark' : 'light');
});

/* ---------- En-tête : filet au défilement ---------- */
const header = $('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Menu déroulant Services ---------- */
for (const drop of $$('[data-drop]')) {
  const btn = $<HTMLButtonElement>('button', drop)!;
  const panel = $('.drop-panel', drop)!;
  const set = (open: boolean) => {
    btn.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  };
  btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
  drop.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !panel.hidden) {
      set(false);
      btn.focus();
    }
  });
  drop.addEventListener('focusout', (e) => {
    if (!drop.contains(e.relatedTarget as Node)) set(false);
  });
  document.addEventListener('click', (e) => {
    if (!drop.contains(e.target as Node)) set(false);
  });
  if (window.matchMedia('(hover: hover)').matches) {
    let t: number | undefined;
    drop.addEventListener('mouseenter', () => {
      clearTimeout(t);
      set(true);
    });
    drop.addEventListener('mouseleave', () => {
      t = window.setTimeout(() => set(false), 180);
    });
  }
}

/* ---------- Menu mobile ---------- */
const menuBtn = $<HTMLButtonElement>('[data-menu-toggle]');
const menu = $('[data-menu]');
function setMenu(open: boolean) {
  if (!menuBtn || !menu) return;
  menuBtn.setAttribute('aria-expanded', String(open));
  menu.hidden = !open;
  document.body.style.overflow = open ? 'hidden' : '';
  if (open) $<HTMLAnchorElement>('a', menu)?.focus();
}
menuBtn?.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
menu?.addEventListener('click', (e) => {
  if ((e.target as Element).closest('a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu && !menu.hidden) {
    setMenu(false);
    menuBtn?.focus();
  }
});
window.matchMedia('(min-width: 981px)').addEventListener('change', (e) => e.matches && setMenu(false));

/* ---------- Titres qui s'élargissent à leur arrivée ---------- */
const stretchers = $$('.stretch-in');
if (reduced.matches || !('IntersectionObserver' in window)) {
  stretchers.forEach((el) => el.classList.add('is-in'));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { threshold: 0.4 },
  );
  stretchers.forEach((el) => io.observe(el));
}

/* ---------- Boutons « Copier » ---------- */
for (const btn of $$<HTMLButtonElement>('[data-copy]')) {
  btn.addEventListener('click', async () => {
    const label = btn.textContent;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy ?? '');
      btn.textContent = 'Copié';
    } catch {
      btn.textContent = 'Copie impossible';
    }
    setTimeout(() => (btn.textContent = label), 2000);
  });
}

/* ---------- Filtres des réalisations ---------- */
const filterBar = $('[data-filters]');
if (filterBar) {
  const items = $$('[data-tags]');
  const status = $('[data-filter-status]');
  filterBar.hidden = false;
  filterBar.addEventListener('click', (e) => {
    const btn = (e.target as Element).closest<HTMLButtonElement>('button[data-filter]');
    if (!btn) return;
    const f = btn.dataset.filter!;
    $$('button[data-filter]', filterBar).forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    let n = 0;
    for (const it of items) {
      const show = f === 'tous' || (it.dataset.tags ?? '').split(' ').includes(f);
      it.hidden = !show;
      if (show) n++;
    }
    if (status) status.textContent = `${n} projet${n > 1 ? 's' : ''} affiché${n > 1 ? 's' : ''}`;
  });
}
