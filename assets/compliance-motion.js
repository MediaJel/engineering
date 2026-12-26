(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const artboards = document.querySelectorAll('.compliance-artboard');
  if (!artboards.length) return;
  const play = svg => {
    svg.classList.remove('is-playing');
    void svg.getBoundingClientRect();
    svg.classList.add('is-playing');
  };
  if (reduceMotion) {
    document.querySelectorAll('[data-replay]').forEach(button => { button.hidden = true; });
    return;
  }
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      play(entry.target.querySelector('.motion-art'));
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.35 });
  artboards.forEach(board => observer.observe(board));
  document.querySelectorAll('[data-replay]').forEach(button => {
    button.addEventListener('click', () => play(document.getElementById(button.dataset.replay)));
  });
})();
