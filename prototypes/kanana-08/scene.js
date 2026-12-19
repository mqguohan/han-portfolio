// Each cutout follows its own position in the document. No timeline or scroll lock.
(() => {
  const root = document.querySelector('#community');
  const parts = [...root.querySelectorAll('[data-drift]')].map((image, index) => {
    const [x, y] = image.dataset.drift.split(',').map(Number);
    return { image, x, y, index };
  });
  let queued = false;
  let unit;

  function measure() {
    const vh = window.innerHeight;
    const end = document.documentElement.scrollHeight - vh;
    unit = Math.min(1, root.clientWidth / 1150);
    for (const part of parts) {
      const { image, index } = part;
      let top = 0;
      for (let el = image; el; el = el.offsetParent) top += el.offsetTop;
      const truck = image.classList.contains('truck');
      const length = vh * (truck ? 0.56 : 0.34);
      const stagger = (index % 4) * 0.032;
      part.finish = Math.min(end - 8, top - vh * (0.66 - stagger) + length - vh * 0.28);
      part.start = part.finish - length;
    }
    render();
  }

  function render() {
    queued = false;
    const scroll = window.scrollY;
    for (const part of parts) {
      const { image, x, y, start, finish } = part;
      const t = Math.min(1, Math.max(0, (scroll - start) / (finish - start)));
      if (t === part.last) continue;
      part.last = t;
      const remaining = (1 - t) ** 2;
      image.style.opacity = 1 - remaining;
      image.style.setProperty('--dx', x * unit * remaining + 'px');
      image.style.setProperty('--dy', y * unit * remaining + 'px');
      image.style.setProperty('--scale', 1 - remaining * 0.035);
    }
  }

  window.addEventListener('scroll', () => {
    if (!queued) requestAnimationFrame(render);
    queued = true;
  }, { passive: true });
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  new ResizeObserver(measure).observe(root);
  measure();
})();
