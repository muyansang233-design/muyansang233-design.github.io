(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  // The cover has its own pause button and visibility handling in project-cover.js.
  const clips = document.querySelectorAll('.building-video video[loop]');

  // Each choice points to a frame from the corresponding Houdini parameter run.
  for (const study of document.querySelectorAll('.reel-study')) {
    const choices = study.querySelector('.study-choices');
    const buttons = [...choices.querySelectorAll('button')];
    const frames = study.querySelectorAll('[data-lightbox]');
    // Keep the first image lazy, then warm the two alternatives for instant switching.
    const initial = study.querySelector('a:not([hidden]) img');
    const loadAlternatives = () => {
      study.querySelectorAll('a[hidden] img').forEach(image => { image.loading = 'eager'; });
    };
    if (initial.complete) loadAlternatives();
    else initial.addEventListener('load', loadAlternatives, { once: true });

    buttons.forEach((button, index) => {
      button.addEventListener('click', () => {
        buttons.forEach((candidate, i) => {
          candidate.setAttribute('aria-pressed', String(i === index));
          frames[i].hidden = i !== index;
        });
      });
    });
    choices.hidden = false;
  }
  if ('IntersectionObserver' in window) {
    const manuallyPaused = new Set();
    const observer = new IntersectionObserver(entries => {
      for (const { target: clip, isIntersecting } of entries) {
        if (!isIntersecting) {
          if (clip.paused) continue;
          clip.pause();
        } else if (!reducedMotion.matches && !manuallyPaused.has(clip)) {
          clip.play().catch(() => {});
        }
      }
    });
    for (const clip of clips) {
      clip.addEventListener('play', () => manuallyPaused.delete(clip));
      clip.addEventListener('pause', () => {
        const rect = clip.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < innerHeight) manuallyPaused.add(clip);
      });
      observer.observe(clip);
    }
    reducedMotion.addEventListener('change', () => {
      if (reducedMotion.matches) clips.forEach(clip => clip.pause());
    });
  }

  // The Mermaid diagram is rendered locally in both languages and orientations.
  if (document.documentElement.lang === 'zh-CN') {
    const graph = document.querySelector('.vine-flow picture');
    graph.querySelector('source').srcset = './assets/ruin-reclamation/growth-zh-vertical.svg';
    graph.querySelector('img').src = './assets/ruin-reclamation/growth-zh.svg';
  }

  // All four maps use the same projection, so a selection survives a layer change.
  const cache = document.getElementById('environment-cache');
  const map = cache.querySelector('.cache-map');
  const maps = [...map.querySelectorAll('img')];
  const layers = [...cache.querySelectorAll('[data-field]')];
  layers.forEach((layer, index) => {
    layer.addEventListener('click', () => {
      layers.forEach((button, i) => {
        button.setAttribute('aria-pressed', String(i === index));
        maps[i].hidden = i !== index;
      });
      cache.querySelector('.cache-scale code').textContent = layer.dataset.field;
      cache.querySelector('.cache-max').textContent = layer.dataset.max || '1';
    });
  });

  async function enableNodePicking() {
    const response = await fetch('./assets/ruin-reclamation/nodes.json');
    if (!response.ok) return;
    // Each row contains the Houdini point number, image x/y and four cached values.
    const nodes = await response.json();
    const width = Number(maps[0].getAttribute('width'));
    const height = Number(maps[0].getAttribute('height'));
    const marker = map.querySelector('.cache-marker');
    const nodeId = cache.querySelector('#cache-node');
    const samples = [2002, 189, 1801, 482, 3126];
    function selectNode([id, x, y, ...values]) {
      nodeId.textContent = '#' + id;
      marker.style.left = (100 * x / width) + '%';
      marker.style.top = (100 * y / height) + '%';
      const readings = layers.map((layer, i) => {
        const value = values[i].toFixed(3);
        layer.querySelector('b').textContent = value;
        return layer.querySelector('.cache-label').textContent + ' ' + value;
      });
      cache.querySelector('#cache-readout').textContent = [nodeId.textContent, ...readings].join(', ');
    }
    map.addEventListener('click', event => {
      if (!event.detail) {
        const next = (samples.indexOf(Number(nodeId.textContent.slice(1))) + 1) % samples.length;
        selectNode(nodes.find(([id]) => id === samples[next]));
        return;
      }
      const rect = map.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width * width;
      const y = (event.clientY - rect.top) / rect.height * height;
      const distance = ([, px, py]) => (px - x) ** 2 + (py - y) ** 2;
      selectNode(nodes.reduce((a, b) => distance(a) < distance(b) ? a : b));
    });
    map.disabled = false;
  }
  enableNodePicking().catch(() => { /* Keep the four maps and default sample available. */ });

  // Both renders cover age 0–1 at different frame rates. Seek by elapsed time.
  const comparison = document.getElementById('leaf-comparison');
  const renders = [...comparison.querySelectorAll('video')];
  const controls = document.querySelector('.ivy-controls');
  const slider = controls.querySelector('input');
  const readout = controls.querySelector('output');
  const seek = video => {
    if (Number.isFinite(video.duration)) video.currentTime = slider.valueAsNumber * video.duration;
  };
  slider.addEventListener('input', () => {
    readout.value = slider.valueAsNumber.toFixed(2);
    renders.forEach(seek);
  });

  // Local static servers may ignore byte ranges. Buffer these two small clips
  // as blobs so the comparison can seek on those servers too.
  async function prepareComparison() {
    const sources = await Promise.all(renders.map(async video => {
      const response = await fetch(video.querySelector('source').src);
      if (!response.ok) throw new Error('Comparison video unavailable');
      return response.blob();
    }));
    renders.forEach((video, i) => {
      video.addEventListener('loadedmetadata', () => seek(video), { once: true });
      video.src = URL.createObjectURL(sources[i]);
      video.preload = 'auto';
      video.controls = false;
    });
    controls.hidden = false;
  }

  if ('IntersectionObserver' in window) {
    const loader = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      loader.disconnect();
      prepareComparison().catch(() => { /* Native controls remain available. */ });
    }, { rootMargin: '500px 0px' });
    loader.observe(comparison);
  }
})();
