
(() => {
  const opening = document.querySelector('[data-opening]');
  const skip = document.querySelector('[data-opening-skip]');
  if (!opening) return;

  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let completed = false;

  const completeOpening = () => {
    if (completed) return;
    completed = true;
    opening.classList.add('is-complete');
    setTimeout(() => opening.remove(), 950);
  };

  skip?.addEventListener('click', completeOpening);
  opening.addEventListener('keydown', event => {
    if (['Escape','Enter',' '].includes(event.key)) completeOpening();
  });

  setTimeout(completeOpening, reducedMotion ? 1200 : 8200);
})();
