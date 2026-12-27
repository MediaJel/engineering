(() => {
  const panel = document.querySelector('.hero-cinematic-panel');
  if (!panel || !window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let frame = 0;
  let pointer = { x: 0, y: 0 };
  const render = () => {
    frame = 0;
    panel.style.setProperty('--back-x', `${pointer.x * -4}px`);
    panel.style.setProperty('--back-y', `${pointer.y * -4}px`);
    panel.style.setProperty('--mid-x', `${pointer.x * 3}px`);
    panel.style.setProperty('--mid-y', `${pointer.y * 3}px`);
    panel.style.setProperty('--front-x', `${pointer.x * 7}px`);
    panel.style.setProperty('--front-y', `${pointer.y * 7}px`);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(render);
  };
  panel.addEventListener('pointermove', event => {
    const rect = panel.getBoundingClientRect();
    pointer = {
      x: ((event.clientX - rect.left) / rect.width - .5) * 2,
      y: ((event.clientY - rect.top) / rect.height - .5) * 2
    };
    schedule();
  });
  panel.addEventListener('pointerleave', () => {
    pointer = { x: 0, y: 0 };
    schedule();
  });
})();
