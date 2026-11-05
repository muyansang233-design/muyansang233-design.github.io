(() => {
  document.getElementById('current-year').textContent = new Date().getFullYear();

  const dialog = document.querySelector('.jellyfish-lightbox');
  const image = dialog.querySelector('img');
  const title = dialog.querySelector('h2');
  const original = dialog.querySelector('.jellyfish-lightbox-footer a');
  const stage = dialog.querySelector('.jellyfish-lightbox-stage');
  const sizeToggle = dialog.querySelector('.jellyfish-lightbox-size');
  let trigger;

  const setActualSize = (actual) => {
    stage.classList.toggle('is-native', actual);
    sizeToggle.setAttribute('aria-pressed', String(actual));
    const label = actual ? 'Fit width' : 'Actual size';
    sizeToggle.textContent = window.siteI18n?.t(label) || label;
  };

  for (const link of document.querySelectorAll('[data-lightbox]')) {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
      event.preventDefault();
      trigger = link;
      const thumbnail = link.querySelector('img');
      title.textContent = link.closest('figure').querySelector('figcaption').textContent;
      image.src = link.href;
      image.alt = thumbnail.alt;
      original.href = link.href;
      setActualSize(false);
      dialog.showModal();
      stage.scrollTop = 0;
      stage.scrollLeft = 0;
    });
  }

  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  sizeToggle.addEventListener('click', () => setActualSize(!stage.classList.contains('is-native')));
  dialog.addEventListener('click', (event) => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => trigger?.focus({ preventScroll: true }));

})();
