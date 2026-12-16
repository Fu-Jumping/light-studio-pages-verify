const BLOCK_CONTEXT=true;const BLOCK_DRAG=true;const NOTICE_TEXT="Light Studio · 作品版权所有，仅供在线浏览";
export function isProtectedMediaTarget(target) {
  if (!target || typeof target.closest !== 'function') return false;
  if (target.tagName === 'IMG') return true;
  if (target.closest('[data-psb-media]') && !target.closest('a,button,input,textarea,select')) {
    return true;
  }
  return false;
}

export function initAntiTheft(doc = typeof document !== 'undefined' ? document : undefined) {
  if (!doc) return () => {};
  const win = doc.defaultView || (typeof window !== 'undefined' ? window : undefined);
  let timer = 0;
  let toastEl = null;

  if (BLOCK_DRAG) {
    const imgs = doc.querySelectorAll('#psb-main img, [data-psb-media] img, .psb-gallery-frame img');
    for (const img of imgs) {
      img.draggable = false;
    }
  }

  const showNotice = () => {
    if (!NOTICE_TEXT || !doc.body) return;
    if (!toastEl) {
      toastEl = doc.createElement('div');
      toastEl.className = 'psb-anti-theft-toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      toastEl.dataset.psbAntiTheftToast = 'true';
      doc.body.appendChild(toastEl);
    }
    toastEl.textContent = NOTICE_TEXT;
    toastEl.classList.add('is-visible');
    if (timer && win && win.clearTimeout) win.clearTimeout(timer);
    if (win && win.setTimeout) {
      timer = win.setTimeout(() => {
        if (toastEl) toastEl.classList.remove('is-visible');
      }, 1800);
    }
  };

  const onContextMenu = (event) => {
    if (!BLOCK_CONTEXT) return;
    if (!isProtectedMediaTarget(event.target)) return;
    event.preventDefault();
    showNotice();
  };

  const onDragStart = (event) => {
    if (!BLOCK_DRAG) return;
    if (!isProtectedMediaTarget(event.target)) return;
    event.preventDefault();
  };

  doc.addEventListener('contextmenu', onContextMenu);
  doc.addEventListener('dragstart', onDragStart);

  const cleanup = () => {
    if (timer && win && win.clearTimeout) win.clearTimeout(timer);
    doc.removeEventListener('contextmenu', onContextMenu);
    doc.removeEventListener('dragstart', onDragStart);
  };
  if (win && win.addEventListener) {
    win.addEventListener('pagehide', cleanup, { once: true });
  }
  return cleanup;
}

if (typeof document !== 'undefined') {
  initAntiTheft(document);
}
