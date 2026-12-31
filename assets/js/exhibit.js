// Canvas paint styles need resolved colors. Keep the series names used in
// the demos and their legends separate from the site's interface colors.
window.exhibitColors = (() => {
  const style = getComputedStyle(document.documentElement);
  const color = name => style.getPropertyValue('--' + name).trim();
  return {
    deep: color('white'), free: color('wash'),
    line: color('wash'), lineStrong: color('focus'),
    text: color('ink'), strong: color('ink'), muted: color('link'), faint: color('muted'),
    teal: color('series-teal'), tealDeep: color('series-teal'), cTeal: color('series-teal'),
    sky: color('link'), skyBright: color('focus'), btc: color('ink'),
    amber: color('series-amber'), rose: color('series-rose'),
    violet: color('series-violet'), lime: color('series-lime')
  };
})();

// Keep the keyboard cursor separate from the bitmap so animation frames
// cannot erase it. Each exhibit maps its own data coordinates to CSS pixels.
window.exhibitCanvasKeys = (canvas, controls) => {
  const wrap = document.createElement('div');
  const cursor = document.createElement('span');
  const help = document.createElement('div');
  const status = document.createElement('strong');
  wrap.className = 'canvas-control';
  cursor.className = 'canvas-cursor';
  cursor.setAttribute('aria-hidden', 'true');
  help.className = 'canvas-help';
  help.id = canvas.id + '-help';
  status.setAttribute('role', 'status');
  help.append(controls.hint + ' ', status);
  canvas.before(wrap);
  wrap.append(canvas, cursor, help);

  // Scope raw arrow keys to this single custom control. Tab still exits.
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'application');
  canvas.setAttribute('aria-describedby', help.id);

  function positionCursor() {
    if (document.activeElement !== canvas) return;
    const point = controls.point();
    if (!point) return;
    cursor.style.left = point.x + 'px';
    cursor.style.top = point.y + 'px';
    return true;
  }

  function refresh() {
    if (!positionCursor()) return;
    const text = controls.describe();
    if (status.textContent !== text) status.textContent = text;
  }

  canvas.addEventListener('focus', refresh);
  // Pointer edits can keep keyboard focus. Read the new state after the
  // canvas handlers run, even when they were registered after this helper.
  wrap.addEventListener('click', refresh);
  wrap.addEventListener('pointerup', refresh);
  wrap.addEventListener('pointercancel', refresh);
  let pendingMove = false;
  function refreshMove() {
    if (pendingMove || document.activeElement !== canvas || !canvas.matches(':focus-visible')) return;
    pendingMove = true;
    requestAnimationFrame(() => {
      pendingMove = false;
      refresh();
    });
  }
  wrap.addEventListener('pointermove', refreshMove);
  wrap.addEventListener('mousemove', refreshMove);
  wrap.addEventListener('touchmove', refreshMove, { passive: true });
  canvas.addEventListener('keydown', event => {
    if (event.ctrlKey || event.altKey || event.metaKey) return;
    const key = event.key;
    const dx = Number(key === 'ArrowRight') - Number(key === 'ArrowLeft');
    const dy = Number(key === 'ArrowDown') - Number(key === 'ArrowUp');
    if (dx || dy) {
      controls.move(dx, dy, event.shiftKey);
    } else if (key === 'Enter' || key === ' ') {
      if (!event.repeat) controls.activate();
    } else if (key === 'Escape') {
      controls.escape();
    } else {
      return;
    }
    event.preventDefault();
    refresh();
  });
  if (window.ResizeObserver) {
    new ResizeObserver(() => requestAnimationFrame(refresh)).observe(canvas);
  } else {
    window.addEventListener('resize', refresh);
  }
  // Animated controls can track the drawing and announce only the final result.
  return { positionCursor, refresh };
};

// Keep native hover titles, with just one Tab stop per set of token details.
window.exhibitAppendToken = (row, token) => {
  if (token.title) {
    token.tabIndex = row.querySelector('[title]') ? -1 : 0;
    token.classList.add('token-detail');
    token.setAttribute('role', 'group');
    token.setAttribute('aria-label', token.textContent + ' ' + token.title + '. Use left and right arrows for more.');
    token.addEventListener('keydown', event => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      const items = Array.from(row.querySelectorAll('[title]'));
      const next = items[items.indexOf(token) + (event.key === 'ArrowLeft' ? -1 : 1)];
      if (next) {
        token.tabIndex = -1;
        next.tabIndex = 0;
        next.focus();
      }
    });
  }
  row.appendChild(token);
};
