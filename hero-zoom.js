const hero = document.querySelector('#home');
const heading = hero?.querySelector('#hero-title');
const stage = hero?.querySelector('.hero-layout');
const copy = heading?.parentElement;
const projectsSection = document.querySelector('#work');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (heading && stage && copy) {
  let frame;
  let previousProgress = 0;
  let handedOff = false;
  const clamp = value => Math.min(1, Math.max(0, value));

  function update() {
    frame = undefined;
    if (reducedMotion.matches) return;

    const { top, height } = hero.getBoundingClientRect();
    const distance = Math.max(1, height - stage.offsetHeight);
    const progress = clamp(-top / distance);
    const foreground = clamp((progress - 0.2) / 0.28);
    const exit = clamp((progress - 0.64) / 0.36);
    const titleCenter = copy.offsetTop + heading.offsetTop + heading.offsetHeight / 2;
    const viewportCenter = Math.min(window.innerHeight, stage.offsetHeight) / 2;
    const centerOffset = viewportCenter - titleCenter;

    hero.style.setProperty('--hero-detail-opacity', 1 - clamp(progress / 0.2));
    hero.classList.toggle('title-isolated', progress >= 0.2);
    heading.style.setProperty('--name-lift', (centerOffset * foreground) + 'px');
    heading.style.setProperty('--name-scale', 1 + 0.08 * foreground);
    heading.style.setProperty('--name-opacity', progress >= 1 ? 0 : 1 - exit);
    hero.style.setProperty('--scene-scale', 1 + 0.24 * progress);
    hero.style.setProperty('--scene-opacity', 0.4 * (1 - progress));

    if (progress < 0.15) handedOff = false;
    const leavingHome = previousProgress >= 0.2 && previousProgress < 0.88 && progress >= 0.88;
    previousProgress = progress;

    if (leavingHome && !handedOff && (!location.hash || location.hash === '#home') &&
        projectsSection?.getBoundingClientRect().top > window.innerHeight * 0.5) {
      handedOff = true;
      projectsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function schedule() {
    if (frame === undefined) frame = requestAnimationFrame(update);
  }

  function syncMotion() {
    hero.classList.toggle('has-title-scroll', !reducedMotion.matches);
    if (reducedMotion.matches) hero.classList.remove('title-isolated');
    update();
  }

  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reducedMotion.addEventListener('change', syncMotion);
  syncMotion();
}
