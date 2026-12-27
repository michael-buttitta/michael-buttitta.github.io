(() => {
  const menu = document.querySelector('.menu');
  const nav = document.querySelector('#nav');
  const compact = matchMedia('(max-width: 760px)');
  function setMenu(open) {
    menu.hidden = !compact.matches;
    menu.setAttribute('aria-expanded', open);
    nav.hidden = compact.matches && !open;
  }
  setMenu(false);
  compact.addEventListener('change', () => setMenu(false));
  menu.addEventListener('click', () => setMenu(nav.hidden));
  nav.addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && compact.matches && !nav.hidden) {
      setMenu(false);
      menu.focus();
    }
  });
})();
