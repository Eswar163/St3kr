const field = document.querySelector('.hero-starfield');
const canvas = field?.querySelector('canvas');
const context = canvas?.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

if (context) {
  const stars = Array.from({ length: 120 }, (_, i) => ({
    x: Math.random(), y: Math.random(), depth: 0.22 + Math.random() * 0.78,
    bright: i % 7 === 0
  }));
  let width = 0;
  let height = 0;
  let frame;
  let start;
  let elapsed = 0;
  let lastScroll = -Infinity;

  function draw(seconds, moving) {
    context.clearRect(0, 0, width, height);
    for (const star of stars) {
      const x = ((star.x + seconds * 0.033 * star.depth) % 1) * width;
      const y = ((star.y + seconds * 0.17 * star.depth) % 1) * height;
      const quiet = width > 700 && x < width * 0.49 ? 0.42 : 1;
      const alpha = quiet * (star.bright ? 0.88 : 0.25 + star.depth * 0.38);
      const radius = star.bright ? 1.8 * star.depth + 0.8 : 0.7 + star.depth;
      if (moving && star.bright) {
        const length = 12 + star.depth * 54;
        const trail = context.createLinearGradient(x, y, x - length * 0.24, y - length);
        trail.addColorStop(0, 'rgba(255,139,155,' + alpha + ')');
        trail.addColorStop(1, 'rgba(192,28,62,0)');
        context.strokeStyle = trail;
        context.lineWidth = radius;
        context.beginPath();
        context.moveTo(x - length * 0.24, y - length);
        context.lineTo(x, y);
        context.stroke();
      }
      context.fillStyle = star.bright ? 'rgba(255,185,196,' + alpha + ')' : 'rgba(217,98,126,' + alpha + ')';
      context.beginPath();
      context.arc(x, y, radius, 0, Math.PI * 2);
      context.fill();
    }
  }

  function resize() {
    ({ clientWidth: width, clientHeight: height } = field);
    const scale = Math.min(devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    context.setTransform(scale, 0, 0, scale, 0, 0);
    draw(elapsed, false);
  }
  function step(now) {
    const gap = start === undefined ? 0 : Math.min((now - start) / 1000, 0.05);
    elapsed += gap;
    start = now;
    const moving = now - lastScroll < 900;
    draw(elapsed, moving);
    frame = moving ? requestAnimationFrame(step) : undefined;
    if (!moving) start = undefined;
  }
  function play(linger = 0) {
    if (reduced.matches || document.hidden) return;
    lastScroll = performance.now() + linger;
    if (frame === undefined) frame = requestAnimationFrame(step);
  }
  function stop() {
    cancelAnimationFrame(frame);
    frame = undefined;
    start = undefined;
    draw(elapsed, false);
  }
  resize();
  new ResizeObserver(resize).observe(field);
  window.addEventListener('scroll', () => play(), { passive: true });
  reduced.addEventListener('change', () => reduced.matches ? stop() : play());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
  play(3900);
}
