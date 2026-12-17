(() => {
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
