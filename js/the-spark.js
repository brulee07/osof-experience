
(() => {
  const root = document.querySelector('#the-spark');
  if (!root) return;
  if (!('IntersectionObserver' in window)) {
    root.classList.add('is-active');
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting && entry.intersectionRatio > .38) {
        root.classList.add('is-active');
        observer.disconnect();
      }
    });
  }, {threshold:[.2,.38,.6]});
  observer.observe(root);
})();
