const motion = matchMedia('(prefers-reduced-motion: no-preference)');
const sections = [
  ['work', '.section-heading', '.projects-balanced > article', ''],
  ['skills', '.section-heading', '', '.skills-layout'],
  ['archive', '.competition-heading', '.ctf-preview, .competition-footer', '.ctf-preview, .competition-footer'],
  ['certifications', '.section-heading', '.credential-list > article', '.credential-list'],
  ['writeups', '.section-heading', '.writeup-grid > article', '.writeup-grid'],
  ['experience', '.section-heading', '.credential-list > article', '.credential-list'],
  ['about', 'h2', '.about-body', '.about-body'],
  ['contact', '#contact-title, .contact-description', '', '.contact-options'],
].flatMap(([id, headings, cards, body]) => {
  const section = document.getElementById(id);
  if (!section) return [];
  section.querySelectorAll(headings).forEach(element => element.setAttribute('data-depth-heading', ''));
  if (cards) section.querySelectorAll(cards).forEach(element => element.setAttribute('data-depth-card', ''));
  if (body) section.querySelectorAll(body).forEach(element => element.setAttribute('data-depth-body', ''));
  return [section];
});

const skillsBody = document.querySelector('#skills .skills-layout');
const headings = [...document.querySelectorAll('[data-depth-heading]')];
const skillCards = [...document.querySelectorAll('#skills :is(.skills-intro, .skill-group)')];

const transitions = sections.slice(1).map((incoming, index) => ({
  incoming,
  outgoing: sections[index],
  current: null,
}));

let frame = 0;
let previousTime = 0;
let previousScroll = window.scrollY;
let direction = 0;
const clamp = value => Math.min(1, Math.max(0, value));
const smoothstep = value => value * value * (3 - 2 * value);

function update(time) {
  frame = 0;
  if (!motion.matches) return;

  const blend = 1 - Math.exp(-Math.min(time - previousTime, 48) / 110);
  previousTime = time;
  const viewport = window.innerHeight;
  const scroll = window.scrollY;
  if (scroll !== previousScroll) direction = Math.sign(scroll - previousScroll);
  previousScroll = scroll;

  // Measure the cards at their resting position during the incoming reveal.
  const skillsLift = skillsBody ? parseFloat(getComputedStyle(skillsBody).translate.split(' ')[1]) || 0 : 0;
  const headingExits = headings.map(heading => {
    const lift = parseFloat(getComputedStyle(heading).translate.split(' ')[1]) || 0;
    const restingBottom = heading.getBoundingClientRect().bottom - lift;
    return smoothstep(clamp((viewport * 0.29 - restingBottom) / (viewport * 0.23)));
  });

  const skillExits = skillCards.map(card => {
    const { top, bottom } = card.getBoundingClientRect();
    // Scaling around the center keeps the measured midpoint stable.
    const center = (top + bottom) / 2 - skillsLift;
    const halfHeight = card.offsetHeight / 2;
    const exitDistance = Math.min(card.offsetHeight * 0.9, viewport * 0.34);
    const remaining = direction < 0
      ? viewport - (center - halfHeight)
      : center + halfHeight;
    return direction ? smoothstep(clamp(1 - remaining / exitDistance)) : 0;
  });

  const atBottom = scroll + viewport >= document.documentElement.scrollHeight - 2;
  const targets = transitions.map(({ incoming }) =>
    atBottom && incoming.id === 'contact'
      ? 1
      : clamp((1.1 - incoming.getBoundingClientRect().top / viewport) / 0.85)
  );

  headings.forEach((heading, index) => {
    const exit = headingExits[index];
    heading.style.setProperty('--heading-exit-lift', (-24 * exit) + 'px');
    heading.style.setProperty('--heading-exit-opacity', 1 - exit);
  });

  skillCards.forEach((card, index) => {
    const exit = skillExits[index];
    card.style.setProperty('--skill-exit-scale', 1 - 0.3 * exit);
    card.style.setProperty('--skill-exit-opacity', 1 - 0.74 * exit);
  });

  transitions.forEach((transition, index) => {
    const { incoming, outgoing, current } = transition;
    const target = targets[index];
    const progress = current === null || Math.abs(target - current) < 0.002
      ? target
      : current + (target - current) * blend;
    if (progress !== target) schedule();
    if (progress === current) return;
    transition.current = progress;

    const depth = smoothstep(progress);
    const reveal = smoothstep(clamp((progress - 0.08) / 0.75));
    const travel = 1 - reveal;

    outgoing.style.setProperty('--depth-scale', 1 - (outgoing.id === 'work' ? 0.28 : 0.15) * depth);
    outgoing.style.setProperty('--depth-opacity', 1 - 0.7 * depth);
    outgoing.style.setProperty('--depth-drift', (18 * depth) + 'px');
    incoming.style.setProperty('--depth-rise', (40 * travel) + 'px');
    incoming.style.setProperty('--depth-reveal', 1 - 0.78 * travel);

    const bodyReveal = smoothstep(clamp((progress - 0.16) / 0.7));
    incoming.style.setProperty('--depth-body-rise', (32 * (1 - bodyReveal)) + 'px');
    incoming.style.setProperty('--depth-body-opacity', 0.5 + 0.5 * bodyReveal);
  });
}

function schedule() {
  if (!frame && motion.matches) frame = requestAnimationFrame(update);
}

window.addEventListener('scroll', schedule, { passive: true });
window.addEventListener('resize', schedule);
motion.addEventListener('change', () => {
  transitions.forEach(transition => { transition.current = null; });
  schedule();
});
schedule();
