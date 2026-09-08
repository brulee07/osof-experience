
(() => {
  const image = document.querySelector('[data-scene01-image]');
  const year = document.querySelector('[data-scene01-year]');
  const title = document.querySelector('[data-scene01-title]');
  const meaning = document.querySelector('[data-scene01-meaning]');
  const buttons = [...document.querySelectorAll('[data-scene01-event]')];
  if (!image || !year || !title || !meaning || !buttons.length) return;

  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    image.classList.add('is-changing');
    setTimeout(() => {
      image.src = button.dataset.image;
      image.alt = button.dataset.title;
      year.textContent = button.dataset.year;
      title.textContent = button.dataset.title;
      meaning.textContent = button.dataset.meaning;
      image.classList.remove('is-changing');
    }, 160);
  }));
})();
