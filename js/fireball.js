const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const canvas = document.getElementById('fire-canvas');
const video = document.getElementById('fire-video');
const play = document.getElementById('fire-play');
const gain = document.querySelector('.fire-gain');
const views = document.querySelectorAll('[data-view]');
const inputs = document.querySelectorAll('.fire-settings input');
const translate = key => window.siteI18n.t(key);

function select(buttons, current) {
  for (const button of buttons) button.setAttribute('aria-pressed', String(button === current));
}

// The same frame and camera are used for both views of the material.
const comparisons = document.querySelectorAll('[data-stack]');
for (const button of comparisons) {
  button.addEventListener('click', () => {
    select(comparisons, button);
    const stack = button.dataset.stack === 'stack';
    for (const link of document.querySelectorAll('[data-stack-image]')) {
      const img = link.querySelector('img');
      const [soloTitle, stackTitle] = link.closest('figure').querySelectorAll('h3 span');
      soloTitle.hidden = stack;
      stackTitle.hidden = !stack;
      const filename = stack ? link.dataset.stackImage : link.dataset.solo;
      link.href = img.src = './assets/fireball/' + filename + '.webp';
      img.alt = (stack ? stackTitle : soloTitle).textContent;
    }
  });
}

function showRecording() {
  canvas.hidden = true;
  document.querySelectorAll('.fire-hint, .fire-transport, .fire-settings, .fire-gain')
    .forEach(element => { element.hidden = true; });
  video.hidden = false;
  document.getElementById('fire-notice').hidden = false;
  let resume = !reducedMotion.matches;
  new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.2) {
      if (resume) video.play().catch(() => {});
    } else if (!video.paused) {
      resume = true;
      video.pause();
    }
  }, { threshold: 0.2 }).observe(video);
  video.addEventListener('play', () => { resume = false; });
}

async function start() {
  const { createFireball } = await import('../assets/fireball/renderer.js');
  const draw = createFireball(canvas, matchMedia('(pointer: coarse)').matches ? 5 : 6);
  const initialView = { view: 'final', time: 2.2, yaw: -0.15, pitch: 0 };
  const state = { ...initialView };
  let paused = reducedMotion.matches;
  let frame = 0;
  let previousTime;
  let visible = false;

  function render(now) {
    frame = 0;
    if (document.hidden || !visible || canvas.hidden) return;
    if (!paused && previousTime != null) state.time += Math.min(0.1, (now - previousTime) / 1000);
    previousTime = now;
    draw(state);
    if (!paused) schedule();
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function resize() {
    const ratio = Math.min(devicePixelRatio, 2, 1280 / canvas.clientWidth);
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
    schedule();
  }

  function setPaused(value) {
    paused = value;
    previousTime = null;
    play.classList.toggle('paused', paused);
    play.setAttribute('aria-label', translate(paused ? 'Play animation' : 'Pause animation'));
    schedule();
  }

  function setView(button) {
    state.view = button.dataset.view;
    select(views, button);
    gain.hidden = state.view !== 'waves';
    // The outer sine shader has no Perlin threshold.
    document.getElementById('coverage').disabled = !gain.hidden;
    schedule();
  }

  function update(input) {
    state[input.id] = input.valueAsNumber;
    const fraction = (input.valueAsNumber - input.min) / (input.max - input.min);
    input.style.setProperty('--fill', fraction * 100 + '%');
    input.parentElement.querySelector('output').value = state[input.id].toFixed(2);
    schedule();
  }

  function reset() {
    Object.assign(state, initialView);
    previousTime = null;
    for (const input of inputs) {
      input.value = input.defaultValue;
      update(input);
    }
    setView(views[0]);
  }

  function orbit(dx, dy) {
    state.yaw += dx;
    state.pitch = Math.max(-1.42, Math.min(1.42, state.pitch + dy));
    schedule();
  }
  let drag;
  canvas.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary) return;
    canvas.setPointerCapture(event.pointerId);
    drag = event;
  });
  canvas.addEventListener('pointermove', event => {
    if (!drag || !canvas.hasPointerCapture(event.pointerId)) return;
    orbit((event.clientX - drag.clientX) * 5 / canvas.clientWidth,
          (drag.clientY - event.clientY) * 3 / canvas.clientHeight);
    drag = event;
  });
  canvas.addEventListener('lostpointercapture', () => { drag = null; });
  canvas.addEventListener('keydown', event => {
    switch (event.key) {
      case 'ArrowLeft': orbit(-0.12, 0); break;
      case 'ArrowRight': orbit(0.12, 0); break;
      case 'ArrowUp': orbit(0, 0.12); break;
      case 'ArrowDown': orbit(0, -0.12); break;
      case ' ': setPaused(!paused); break;
      default: return;
    }
    event.preventDefault();
  });

  video.pause();
  video.hidden = true;
  canvas.hidden = false;
  document.querySelectorAll('.fire-transport, .fire-hint, .fire-settings')
    .forEach(element => { element.hidden = false; });
  for (const button of views) button.addEventListener('click', () => setView(button));
  for (const input of inputs) input.addEventListener('input', () => update(input));
  document.getElementById('fire-reset').addEventListener('click', reset);
  play.addEventListener('click', () => setPaused(!paused));
  reducedMotion.addEventListener('change', () => setPaused(reducedMotion.matches));

  canvas.addEventListener('webglcontextlost', showRecording);
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    // Keep the live renderer idle while only the top edge peeks below the cover.
    visible = entry.intersectionRatio >= 0.2;
    previousTime = null;
    if (visible) schedule();
  }, { threshold: 0.2 }).observe(canvas);
  document.addEventListener('visibilitychange', () => {
    previousTime = null;
    if (!document.hidden) schedule();
  });
  reset();
  setPaused(paused);
  resize();
}

start().catch(error => {
  console.warn('Fireball preview unavailable', error);
  showRecording();
});
