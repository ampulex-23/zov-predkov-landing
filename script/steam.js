/* Procedural steam animation overlay for the hero section (Canvas 2D)
   - Creates a canvas .steam-layer over .hero background image
   - Renders soft steam puffs (radial gradients) that rise, expand, drift, and fade
   - Adaptive to DPI and resize, respects prefers-reduced-motion
*/
(function() {
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

  // Find hero section
  const hero = document.querySelector('section.hero');
  if (!hero) return;

  // Create canvas overlay
  const canvas = document.createElement('canvas');
  canvas.className = 'steam-layer';
  hero.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  let w = 0, h = 0;

  function resize() {
    const rect = hero.getBoundingClientRect();
    w = Math.ceil(rect.width);
    h = Math.ceil(rect.height);
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    canvas.width = Math.ceil(w * dpr);
    canvas.height = Math.ceil(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // Steam puff system
  const MAX_PUFFS = 40; // balanced for perf
  const puffs = [];
  let lastSpawn = 0;

  function spawnPuff(now) {
    // Spawn at bottom area with slight horizontal randomness
    const baseY = h * (0.55 + Math.random() * 0.15); // start slightly above bottom to avoid UI overlap
    const life = 4000 + Math.random() * 4500; // ms
    const size = 60 + Math.random() * 120; // initial radius px
    const driftX = (-0.2 + Math.random() * 0.4); // px/ms
    const rise = (0.02 + Math.random() * 0.06); // px/ms
    const swirlAmp = 15 + Math.random() * 25; // px
    const swirlFreq = 0.001 + Math.random() * 0.002;
    const hue = 30 + Math.random() * 10; // warm tint to match wood tones

    puffs.push({
      x: (w * 0.25) + Math.random() * (w * 0.5),
      y: baseY,
      r: size,
      life,
      born: now,
      driftX,
      rise,
      swirlAmp,
      swirlFreq,
      hue,
      seed: Math.random() * 1000
    });
  }

  function drawPuff(p, t) {
    const age = t - p.born;
    const k = clamp(age / p.life, 0, 1);

    // Motion
    const swirl = Math.sin((p.seed + t) * p.swirlFreq) * p.swirlAmp * (1 - k);
    const x = p.x + p.driftX * age + swirl;
    const y = p.y - p.rise * age;

    // Size growth & fade
    const r = p.r * (1 + k * 1.8);
    const alpha = 0.35 * Math.sin(Math.PI * (1 - k)); // ease in/out opacity

    // Soft radial gradient
    const g = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
    // inner slightly warmer, outer cooler transparent
    g.addColorStop(0, `hsla(${p.hue}, 20%, 95%, ${alpha})`);
    g.addColorStop(0.5, `hsla(${p.hue}, 15%, 92%, ${alpha * 0.5})`);
    g.addColorStop(1, `hsla(${p.hue}, 10%, 90%, 0)`);

    ctx.globalCompositeOperation = 'lighter';
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  let running = true;
  function render(t) {
    if (!running) return;
    requestAnimationFrame(render);

    // Clear with slight alpha to create persistence/trail for softness
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = 'rgba(10,10,10,0.10)'; // tiny dark veil keeps steam soft on dark bg
    ctx.fillRect(0, 0, w, h);

    // Spawn control
    const targetRate = 100; // ms between spawns baseline
    if (puffs.length < MAX_PUFFS && (!lastSpawn || t - lastSpawn > targetRate)) {
      spawnPuff(t);
      if (Math.random() < 0.7) spawnPuff(t + 20); // occasional double puff for richness
      lastSpawn = t;
    }

    // Draw & cull
    for (let i = puffs.length - 1; i >= 0; i--) {
      const p = puffs[i];
      if (t - p.born > p.life) {
        puffs.splice(i, 1);
        continue;
      }
      drawPuff(p, t);
    }
  }

  // Pause when tab not visible
  function handleVisibility() {
    if (document.hidden) {
      running = false;
    } else if (!running) {
      running = true;
      requestAnimationFrame(render);
    }
  }

  // Initialize
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('visibilitychange', handleVisibility);
  requestAnimationFrame(render);
})();
