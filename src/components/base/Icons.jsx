// sw: espessura do traço em px do ícone de 24 (padrão 2); cls: classe extra
const makeIcon = (d, vb = 24, sw = 2, cls = "") => (
  <svg
    className={`ico${cls ? " " + cls : ""}`}
    viewBox={`0 0 ${vb} ${vb}`}
    fill="none"
    stroke="currentColor"
    strokeWidth={(vb / 24) * sw}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    dangerouslySetInnerHTML={{ __html: d }}
  />
);

export const ICONS = {
  out: makeIcon('<path d="M7 7h10v10"/><path d="M7 17 17 7"/>'),
  newComponent: makeIcon(
    '<path d="M2.7 10.3a2.41 2.41 0 0 0 0 3.41l7.59 7.59a2.41 2.41 0 0 0 3.41 0l7.59-7.59a2.41 2.41 0 0 0 0-3.41L13.7 2.71a2.41 2.41 0 0 0-3.41 0z"/><path d="M8 12h8"/><path d="M12 8v8"/>',
  ),
  tick: makeIcon('<path d="M20 6 9 17l-5-5"/>'),
  copy: makeIcon('<rect width="14" height="14" x="8" y="8" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>'),
  arrow: makeIcon('<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>'),
  component: makeIcon(
    '<path d="M15.536 11.293a1 1 0 0 0 0 1.414l2.376 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"/><path d="M2.297 11.293a1 1 0 0 0 0 1.414l2.377 2.377a1 1 0 0 0 1.414 0l2.377-2.377a1 1 0 0 0 0-1.414L6.088 8.916a1 1 0 0 0-1.414 0z"/><path d="M8.916 17.912a1 1 0 0 0 0 1.415l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.415l-2.377-2.376a1 1 0 0 0-1.414 0z"/><path d="M8.916 4.674a1 1 0 0 0 0 1.414l2.377 2.376a1 1 0 0 0 1.414 0l2.377-2.376a1 1 0 0 0 0-1.414l-2.377-2.377a1 1 0 0 0-1.414 0z"/>',
  ),
  back: makeIcon('<path d="M19 12H5"/><path d="m12 19-7-7 7-7"/>'),
  home: makeIcon(
    '<path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  ),
  cases: makeIcon(
    '<path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/><path d="M2 10h20"/>',
  ),
  user: makeIcon(
    '<g transform="matrix(.8333 0 0 .8333 -1.333 -1.333)" stroke-width="2.4"><path d="M16.0002 17.3333C19.6821 17.3333 22.6668 14.3486 22.6668 10.6667C22.6668 6.98477 19.6821 4 16.0002 4C12.3183 4 9.3335 6.98477 9.3335 10.6667C9.3335 14.3486 12.3183 17.3333 16.0002 17.3333ZM16.0002 17.3333C18.8291 17.3333 21.5422 18.4571 23.5426 20.4575C25.543 22.4579 26.6668 25.171 26.6668 28M16.0002 17.3333C13.1712 17.3333 10.4581 18.4571 8.45769 20.4575C6.4573 22.4579 5.3335 25.171 5.3335 28"/></g>',
  ),
  linkedin: makeIcon(
    '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/>',
    24,
    1.5,
    "ico--brand",
  ),
  instagram: makeIcon(
    '<rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>',
    24,
    1.5,
    "ico--brand",
  ),
  sun: makeIcon(
    '<circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/>',
  ),
  moon: makeIcon(
    '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"/>',
  ),
  bluetooth: makeIcon('<path d="m7 7 10 10-5 5V2l5 5L7 17"/>'),
  globe: makeIcon('<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/>'),
  chevron: makeIcon('<path d="m6 9 6 6 6-6"/>', 24, 2, "ico--chev"),
  lock: makeIcon('<rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>'),
};

// ícone "maximize-2" (Lucide): avisa no toque que a imagem abre ampliada
export const EXPAND_ICON = makeIcon(
  '<polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" x2="14" y1="3" y2="10"/><line x1="3" x2="10" y1="21" y2="14"/>',
);
