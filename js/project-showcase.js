(() => {
  document.getElementById('current-year').textContent = new Date().getFullYear();

  const dialog = document.querySelector('.showcase-lightbox');
  const image = dialog.querySelector('img');
  const title = dialog.querySelector('h2');
  const original = dialog.querySelector('.showcase-lightbox-footer a');
  const stage = dialog.querySelector('.showcase-lightbox-stage');
  const sizeToggle = dialog.querySelector('.showcase-lightbox-size');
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
      const caption = link.closest('figure').querySelector('figcaption');
      title.textContent = caption.querySelector('h3')?.innerText || caption.textContent;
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

  const deferredPosters = document.querySelectorAll('video[data-poster]');
  if ('IntersectionObserver' in window) {
    const posterObserver = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.poster = target.dataset.poster;
        posterObserver.unobserve(target);
      }
    }, { rootMargin: '500px 0px' });
    deferredPosters.forEach(video => posterObserver.observe(video));
  } else {
    deferredPosters.forEach(video => { video.poster = video.dataset.poster; });
  }
})();
