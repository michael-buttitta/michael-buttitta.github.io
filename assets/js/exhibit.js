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

for (const link of document.querySelectorAll('nav a[data-label]')) {
  link.setAttribute('aria-label', link.dataset.label);
}
