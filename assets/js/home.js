(() => {
  const topics = document.querySelectorAll('#stack [data-topic]');
  function refreshProgress() {
    let count = 0;
    for (const topic of topics) {
      const state = window.TECH_GRAPH.progress.stateOf(topic.dataset.topic);
      if (state === 2) count++;
      if (state) topic.dataset.state = state === 2 ? 'Explored' : 'Started';
      else delete topic.dataset.state;
    }
    document.querySelector('#progress').textContent = `${count} of ${topics.length} explored`;
  }
  window.addEventListener('pageshow', refreshProgress);
  window.addEventListener('storage', refreshProgress);

  const input = document.querySelector('#message');
  const reset = document.querySelector('.entry button');
  const output = document.querySelector('output');
  const plot = document.querySelector('.hash');
  if (!window.crypto?.subtle) {
    output.textContent = 'Live hashing requires HTTPS or localhost.';
    return;
  }

  // One column per hexadecimal digit, in row order from the far corner.
  // Skew each face into its isometric plane, then scale only its height.
  // The 2-unit plinth keeps zero visible.
  function svg(parent, tag, attributes) {
    const element = document.createElementNS(plot.namespaceURI, tag);
    for (const [key, value] of Object.entries(attributes)) element.setAttribute(key, value);
    parent.append(element);
    return element;
  }
  svg(plot, 'path', {
    class: 'base',
    d: 'M0 -125 216 0v8L0 133 -216 8V0Z M-216 0 0 125 216 0 M0 125v8'
  });
  const columns = Array.from({ length: 64 }, (_, index) => {
    const row = Math.floor(index / 8);
    const col = index % 8;
    const column = svg(plot, 'g', { transform: `translate(${(col-row)*26} ${(col+row-7)*15})` });
    const faces = ['left', 'right'].map((face, i) => {
      const plane = svg(column, 'g', { transform: `matrix(${i ? 1 : -1} ${-14 / 24} 0 1 0 14)` });
      return svg(plane, 'path', {
        class: 'side ' + face, d: 'M0 0H24V-1H0Z', 'vector-effect': 'non-scaling-stroke'
      });
    });
    const lid = svg(column, 'path', { class: 'lid', d: 'M0 -14 24 0 0 14 -24 0Z' });
    return digit => {
      const height = digit * 7 + 2;
      faces.forEach(face => face.style.transform = `scaleY(${height})`);
      lid.style.transform = `translateY(-${height}px)`;
    };
  });

  let revision = 0;
  async function updateHash() {
    const current = ++revision;
    const data = new TextEncoder().encode(input.value);
    const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
    if (current !== revision) return;
    const hex = Array.from(bytes, byte => byte.toString(16).padStart(2, '0')).join('');
    output.value = hex;
    columns.forEach((draw, i) => draw(parseInt(hex[i], 16)));
  }

  document.querySelector('.live').hidden = false;
  input.disabled = reset.disabled = false;
  input.addEventListener('input', updateHash);
  reset.addEventListener('click', () => {
    input.value = input.defaultValue;
    input.select();
    updateHash();
  });
  updateHash();
})();
