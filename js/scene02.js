
(() => {
  const root = document.querySelector('#learning');
  if (!root) return;
  const image = root.querySelector('[data-scene02-image]');
  const year = root.querySelector('[data-scene02-year]');
  const title = root.querySelector('[data-scene02-title]');
  const meaning = root.querySelector('[data-scene02-meaning]');
  const buttons = [...root.querySelectorAll('[data-scene02-event]')];

  buttons.forEach(button => button.addEventListener('click', () => {
    buttons.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    image.classList.add('changing');
    setTimeout(() => {
      image.src = button.dataset.image;
      image.alt = button.dataset.title;
      year.textContent = button.dataset.year;
      if (button.dataset.titleHtml) {
        title.innerHTML = button.dataset.titleHtml;
      } else {
        title.textContent = button.dataset.title;
      }
      meaning.textContent = button.dataset.meaning;
      image.classList.remove('changing');
    }, 160);
  }));
})();
