const scene = document.querySelector('#scene');
const page = scene.querySelector('article');
const cue = scene.querySelector('footer');
const layers = Array.from(scene.querySelectorAll('[data-start]'), image => ({
  image, start: Number(image.dataset.start), x: Number(image.dataset.x), y: Number(image.dataset.y)
}));

const clamp = value => Math.min(1, Math.max(0, value));
let pending = false;
function render() {
  pending = false;
  const bounds = scene.getBoundingClientRect();
  const distance = bounds.height - page.offsetHeight;
  const progress = distance > 0 ? clamp(-bounds.top / distance) : 1;
  const unit = Math.min(1, page.clientWidth / 1280);
  for (const { image, start, x, y } of layers) {
    const t = clamp((progress - start) / 0.4);
    const remaining = (1 - t) ** 2;
    image.style.opacity = 1 - remaining;
    image.style.transform = remaining
      ? `translate(${x * unit * remaining}px, ${y * unit * remaining}px) scale(${1 - remaining * 0.025})`
      : 'none';
  }
  cue.style.opacity = clamp(1 - progress * 5);
}
function schedule() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(render);
  }
}

scene.classList.add('motion');
window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
render();
