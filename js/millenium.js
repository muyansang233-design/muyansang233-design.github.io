(() => {
  function setupPasses(comparison) {
    const view = comparison.querySelector('.pass-view');
    const divider = view.querySelector('.pass-divider');
    const layers = [...view.querySelectorAll('img')];
    const slider = comparison.querySelector('input');
    const stops = [...comparison.querySelectorAll('.pass-stops button')];
    const label = i => stops[i].textContent.trim();

    // Each interval wipes one new layer across the previous full frame.
    function render() {
      const value = slider.valueAsNumber;
      const stage = Math.floor(value / 100);
      const reveal = value % 100;
      layers.forEach((layer, index) => {
        const amount = Math.max(0, Math.min(100, value - (index - 1) * 100));
        layer.style.clipPath = 'inset(0 ' + (100 - amount) + '% 0 0)';
        stops[index].setAttribute('aria-pressed', String(value === index * 100));
      });
      comparison.classList.toggle('is-wiping', reveal > 0);
      if (reveal) {
        divider.dataset.left = label(stage + 1);
        divider.dataset.right = label(stage);
      }
      comparison.style.setProperty('--wipe', reveal + '%');
      comparison.style.setProperty('--progress', value / slider.max * 100 + '%');
      slider.setAttribute('aria-valuetext', reveal
        ? label(stage) + ' → ' + label(stage + 1) + ' (' + reveal + '%)'
        : label(stage));
    }

    slider.addEventListener('input', render);
    stops.forEach((button, i) => button.addEventListener('click', () => {
      slider.value = i * 100;
      render();
    }));

    // On the image itself, keep the pair fixed so the divider follows the pointer.
    let pair, startX;
    const fraction = event => {
      const rect = view.getBoundingClientRect();
      return Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    };
    function wipe(event) {
      if (!view.hasPointerCapture(event.pointerId)) return;
      // Let a vertical page scroll cancel the touch before changing the picture.
      if (event.pointerType === 'touch' && event.type === 'pointermove' && Math.abs(event.clientX - startX) < 6) return;
      slider.value = (pair + fraction(event)) * 100;
      render();
    }
    view.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      startX = event.clientX;
      const position = slider.valueAsNumber / 100;
      pair = Math.floor(position);
      if (Number.isInteger(position) && fraction(event) > 0.5) pair--;
      pair = Math.max(0, Math.min(pair, layers.length - 2));
      view.setPointerCapture(event.pointerId);
      if (event.pointerType !== 'touch') wipe(event);
    });
    view.addEventListener('pointermove', wipe);
    view.addEventListener('pointerup', wipe);
    const frameToggle = comparison.querySelector('.frame-toggle');
    frameToggle.addEventListener('click', () => {
      const framed = comparison.classList.toggle('is-framed');
      frameToggle.setAttribute('aria-pressed', String(framed));
      comparison.scrollIntoView({ behavior: 'instant' });
    });
    render();
    window.siteI18n?.ready.then(render).catch(() => {});
  }

  setupPasses(document.getElementById('final'));

  // Show one example per topic. With JavaScript off the studies stay readable in order.
  const galleries = document.querySelectorAll('.study-gallery');
  function showPanel(gallery, id) {
    for (const panel of gallery.querySelectorAll('.study-panel')) panel.hidden = panel.id !== id;
    for (const button of gallery.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.getAttribute('aria-controls') === id));
    }
  }
  for (const gallery of galleries) {
    const choices = gallery.querySelector('.study-choices');
    for (const button of choices.querySelectorAll('button')) {
      button.addEventListener('click', () => showPanel(gallery, button.getAttribute('aria-controls')));
    }
    choices.hidden = false;
    showPanel(gallery, gallery.querySelector('.study-panel').id);
  }

  const modules = document.querySelector('.module-browser');
  const studies = [...modules.querySelectorAll('article')];
  const navigation = modules.querySelector('.module-navigation');
  const tabList = navigation.querySelector('.module-tabs');
  let activeIndex = 0;
  const tabs = studies.map((study, index) => {
    const title = study.querySelector('h3');
    const tab = document.createElement('button');
    tab.type = 'button';
    tab.id = 'tab-' + study.id;
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', study.id);
    tab.textContent = title.textContent;
    tab.addEventListener('click', () => showStudy(index));
    tabList.append(tab);
    study.setAttribute('role', 'tabpanel');
    study.setAttribute('aria-labelledby', tab.id);
    study.tabIndex = 0;
    title.hidden = true;
    return tab;
  });

  function showStudy(index) {
    activeIndex = (index + tabs.length) % tabs.length;
    tabs.forEach((tab, i) => {
      const selected = i === activeIndex;
      tab.tabIndex = selected ? 0 : -1;
      tab.setAttribute('aria-selected', String(selected));
      studies[i].hidden = !selected;
    });
  }

  tabList.addEventListener('keydown', event => {
    const targets = { ArrowLeft: activeIndex - 1, ArrowRight: activeIndex + 1, Home: 0, End: tabs.length - 1 };
    if (!(event.key in targets)) return;
    event.preventDefault();
    showStudy(targets[event.key]);
    tabs[activeIndex].focus({ preventScroll: true });
  });
  navigation.hidden = false;
  showStudy(0);

  // Preserve existing bookmarks to the original component and utility sections.
  function revealLinkedStudy() {
    const id = location.hash.slice(1);
    const aliases = {
      facade: 'layout_boolean', details: 'water_pipes',
      windows: 'layout_boolean', window_cap: 'layout_boolean', sliding_doors: 'layout_boolean',
      balcony_1: 'layout_boolean', balcony_2: 'layout_boolean',
      demo: 'building', floor_stack: 'building', variations: 'building',
      air_conditioner: 'building', overhang_supports: 'building', roof_railings: 'building'
    };
    const target = document.getElementById(aliases[id] || id);
    if (aliases[id] === 'building') {
      target.scrollIntoView();
    } else if (target?.closest('.module-browser')) {
      const study = target.closest('article');
      if (study) showStudy(studies.indexOf(study));
      modules.scrollIntoView();
    } else if (target?.matches('.study-panel')) {
      const gallery = target.closest('.study-gallery');
      showPanel(gallery, target.id);
      gallery.scrollIntoView();
    }
  }
  revealLinkedStudy();
  window.addEventListener('hashchange', revealLinkedStudy);

  // Load and play only the studies in view. Native controls stay available.
  if ('IntersectionObserver' in window) {
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) target.pause();
        else if (!reducedMotion.matches) target.play().catch(() => {});
      }
    });
    document.querySelectorAll('.building-video video').forEach(clip => observer.observe(clip));
  }
})();
