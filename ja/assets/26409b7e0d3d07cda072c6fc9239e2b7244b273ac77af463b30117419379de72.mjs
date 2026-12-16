export function initLocaleSwitcher(doc = typeof document !== 'undefined' ? document : undefined) {
  if (!doc) return () => {};
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : undefined);
  const menus = Array.from(doc.querySelectorAll('details.psb-locale-menu'));
  if (menus.length === 0) return () => {};

  const onDocClick = (event) => {
    const target = event.target;
    for (const menu of menus) {
      if (!menu.open) continue;
      if (target && typeof menu.contains === 'function' && menu.contains(target)) continue;
      menu.open = false;
    }
  };

  const onKeyDown = (event) => {
    if (event.key !== 'Escape') return;
    for (const menu of menus) {
      if (!menu.open) continue;
      menu.open = false;
      const summary = menu.querySelector('summary');
      if (summary && typeof summary.focus === 'function') {
        summary.focus();
      }
    }
  };

  doc.addEventListener('click', onDocClick);
  doc.addEventListener('keydown', onKeyDown);

  const cleanup = () => {
    doc.removeEventListener('click', onDocClick);
    doc.removeEventListener('keydown', onKeyDown);
  };
  if (win && win.addEventListener) {
    win.addEventListener('pagehide', cleanup, { once: true });
  }
  return cleanup;
}

if (typeof document !== 'undefined') {
  initLocaleSwitcher(document);
}
