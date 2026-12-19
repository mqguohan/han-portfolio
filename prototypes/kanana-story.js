// All progress is derived from native scroll position. No timers or wheel listeners.
(() => {
  const parts = [...document.querySelectorAll('.essay [data-enter]')].map(el => {
    const [x,y,delay = 0,kind] = el.dataset.enter.split(' ');
    return {el, anchor: el.closest('[data-assembly]') || el, x:+x, y:+y, delay:+delay, kind};
  });
  const cover = document.querySelector('#welcome .mark');
  const clamp = n => Math.min(1,Math.max(0,n));
  let queued = false, size, start, height;
  function measure() {
    size = Math.min(1,innerWidth / 1050);
    height = innerHeight;
    start = cover.parentElement.offsetHeight;
    const end = document.documentElement.scrollHeight-height;
    for (const part of parts) {
      let top = 0;
      for (let node = part.anchor; node; node = node.offsetParent) top += node.offsetTop;
      const span = Math.min(height*.74, part.anchor.offsetHeight + height*.18);
      part.duration = Math.min(span*.55, height*.36);
      part.stop = Math.min(end-12,top-height*.96+part.duration+part.delay*span);
      part.last = -1;
    }
    render();
  }
  function render() {
    queued = false;
    const y = window.scrollY;
    const exit = clamp(y / start);
    cover.style.transform = 'translateY('+exit*start*.095+'px) scale('+(1-.05*exit)+')';
    for (const part of parts) {
      const t = clamp(1+(y-part.stop)/part.duration);
      if (t === part.last) continue;
      part.last = t;
      const left = (1-t)**2;
      const style = part.el.style;
      style.setProperty('--alpha',1-left);
      style.setProperty('--x',part.x*size*left+'px');
      style.setProperty('--y',part.y*size*left+'px');
      style.setProperty('--s',1-left*.026);
      if (part.kind==='wipe') style.setProperty('--cut',left*100+'%');
      if (part.kind==='arrows') style.setProperty('--travel',left*180);
      if (t===1) style.transform = 'none';
      else style.removeProperty('transform');
    }
  }
  window.addEventListener('scroll',()=>{
    if (!queued) requestAnimationFrame(render);
    queued = true;
  },{passive:true});
  window.addEventListener('resize', measure);
  window.addEventListener('load', measure);
  const observer = new ResizeObserver(measure);
  observer.observe(document.body);
  document.querySelectorAll('.essay').forEach(el=>observer.observe(el));
  measure();
})();
