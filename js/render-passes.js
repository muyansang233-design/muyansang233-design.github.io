(() => {
  function setupPasses(comparison) {
    const view = comparison.querySelector('.pass-view');
    const divider = view.querySelector('.pass-divider');
    const sources = comparison.querySelector('.pass-sources');
    const choices = [...comparison.querySelectorAll('.pass-sources button')];
    const stacks = [...view.querySelectorAll('.pass-stack')];
    const finalImage = comparison.querySelector('.pass-footer a');
    let layers = [...stacks[0].querySelectorAll('img')];
    const caption = comparison.querySelector('.pass-caption');
    const slider = comparison.querySelector('.pass-controls input');
    const stops = [...comparison.querySelectorAll('.pass-stops button')];
    const label = i => stops[i].textContent.trim();
    comparison.style.setProperty('--inner-stops', stops.length - 2);
    slider.max = (stops.length - 1) * 100;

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
      if (caption) {
        const description = layers[Math.round(value / 100)].alt;
        if (caption.textContent !== description) caption.textContent = description;
      }
      slider.setAttribute('aria-valuetext', reveal
        ? label(stage) + ' → ' + label(stage + 1) + ' (' + reveal + '%)'
        : label(stage));
    }

    // Switch cameras as a whole and keep the current stage of the wipe.
    choices.forEach(button => button.addEventListener('click', () => {
      const active = document.getElementById(button.getAttribute('aria-controls'));
      stacks.forEach(stack => { stack.hidden = stack !== active; });
      choices.forEach(choice => choice.setAttribute('aria-pressed', String(choice === button)));
      layers = [...active.querySelectorAll('img')];
      // Fully clipped lazy images may otherwise load only after the first drag.
      layers.forEach(layer => { layer.loading = 'eager'; });
      finalImage.href = active.dataset.final;
      render();
    }));
    if (sources) sources.hidden = false;
    slider.value = slider.min;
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
    render();
    window.siteI18n?.ready.then(render).catch(() => {});
  }

  document.querySelectorAll('.pass-comparison').forEach(setupPasses);
})();
