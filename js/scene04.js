
(() => {
  const root = document.querySelector('#growing');
  if (!root) return;
  const progress = root.querySelector('[data-scene04-progress]');
  const label = root.querySelector('[data-scene04-label]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      if (entry.target.matches('[data-scene04-card]')) {
        progress.textContent = entry.target.dataset.index;
        label.textContent = entry.target.dataset.stage;
      }
    });
  }, {threshold:.42});
  root.querySelectorAll('.scene04__reveal,[data-scene04-card]').forEach(node => observer.observe(node));
})();
