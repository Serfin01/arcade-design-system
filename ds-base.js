// ds-base.js — load the Arcade Design System into this template page.
// In a consuming project, point `base` at the bound _ds/<folder> tree
// relative to this page (e.g. '_ds/arcade' at the root, '../_ds/arcade' one level down).
(() => {
  const base = '_ds/arcade-design-system-ac447881-07da-4cdc-aab4-1988e05a2191';
  for (const p of ['styles.css']) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = base + '/' + p;
    document.head.appendChild(l);
  }
  const s = document.createElement('script');
  s.src = base + '/_ds_bundle.js';
  s.onerror = () => console.error('ds-base.js: failed to load ' + s.src +
    ' — point the base line at the bound _ds/<folder> tree relative to this page, ' +
    'or (in a fresh design system) the bundle may not be compiled yet');
  document.head.appendChild(s);
})();
