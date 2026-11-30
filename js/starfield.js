// Background of drifting points joined by fading lines. Draws one still frame
// when the visitor prefers reduced motion and pauses while the tab is hidden.
(() => {
  'use strict';

  const canvas = document.getElementById('stars');
  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  if (!ctx) return;

  const LINK_DISTANCE = 160;
  const RADIUS = 1.6;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const lightScheme = window.matchMedia('(prefers-color-scheme: light)');

  let width = 0;
  let height = 0;
  let points = [];
  let frame = 0;

  const random = (min, max) => Math.random() * (max - min) + min;

  const colours = () => lightScheme.matches
    ? { point: '63, 107, 0', line: '74, 88, 104' }
    : { point: '207, 255, 4', line: '150, 150, 150' };

  // Fewer points on small screens keeps the line pass cheap on phones.
  const targetCount = () => Math.round(Math.min(90, Math.max(25, (width * height) / 16000)));

  function spawn(anywhere) {
    const point = {
      x: random(0, width),
      y: random(0, height),
      vx: random(-0.35, 0.35),
      vy: random(-0.35, 0.35),
      phase: random(0, Math.PI * 2),
    };
    if (!anywhere) {
      // Enter from a random edge so the field refills without popping.
      const edge = Math.floor(random(0, 4));
      if (edge === 0) { point.y = -RADIUS; point.vy = Math.abs(point.vy) + 0.05; }
      if (edge === 1) { point.x = width + RADIUS; point.vx = -Math.abs(point.vx) - 0.05; }
      if (edge === 2) { point.y = height + RADIUS; point.vy = -Math.abs(point.vy) - 0.05; }
      if (edge === 3) { point.x = -RADIUS; point.vx = Math.abs(point.vx) + 0.05; }
    }
    return point;
  }

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const count = targetCount();
    points = points.filter((p) => p.x <= width + 50 && p.y <= height + 50).slice(0, count);
    while (points.length < count) points.push(spawn(true));
  }

  function draw() {
    const { point, line } = colours();
    ctx.clearRect(0, 0, width, height);

    ctx.lineWidth = 0.8;
    for (let i = 0; i < points.length; i++) {
      for (let j = i + 1; j < points.length; j++) {
        const dx = points[i].x - points[j].x;
        const dy = points[i].y - points[j].y;
        const fraction = Math.hypot(dx, dy) / LINK_DISTANCE;
        if (fraction < 1) {
          ctx.strokeStyle = `rgba(${line}, ${(1 - fraction) * 0.6})`;
          ctx.beginPath();
          ctx.moveTo(points[i].x, points[i].y);
          ctx.lineTo(points[j].x, points[j].y);
          ctx.stroke();
        }
      }
    }

    for (const p of points) {
      ctx.fillStyle = `rgba(${point}, ${Math.abs(Math.cos(p.phase))})`;
      ctx.beginPath();
      ctx.arc(p.x, p.y, RADIUS, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function step() {
    for (const p of points) {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += 0.02;
    }
    points = points.filter((p) => p.x > -50 && p.x < width + 50 && p.y > -50 && p.y < height + 50);
    if (points.length < targetCount()) points.push(spawn(false));
  }

  function loop() {
    step();
    draw();
    frame = window.requestAnimationFrame(loop);
  }

  function start() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    if (reducedMotion.matches || document.hidden) {
      draw();
    } else {
      loop();
    }
  }

  window.addEventListener('resize', () => {
    resize();
    if (reducedMotion.matches) draw();
  });
  document.addEventListener('visibilitychange', start);
  reducedMotion.addEventListener('change', start);
  lightScheme.addEventListener('change', draw);

  resize();
  start();
})();
