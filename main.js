(() => {
  const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // меню
  const burger = $('.burger'), nav = $('#nav');
  const menu = open => { burger.setAttribute('aria-expanded', open); nav.classList.toggle('open', open); document.documentElement.classList.toggle('lock', open); };
  burger.addEventListener('click', () => menu(!nav.classList.contains('open')));
  nav.addEventListener('click', e => e.target.closest('a') && menu(false));
  addEventListener('keydown', e => e.key === 'Escape' && nav.classList.contains('open') && (menu(false), burger.focus()));

  // каталог услуг
  const jobs = $$('.job'), wide = matchMedia('(min-width: 901px)');
  const open = (job, on) => { job.classList.toggle('on', on); $('button', job).setAttribute('aria-expanded', on); };
  jobs.forEach(job => $('h3 button', job).addEventListener('click', () => {
    const was = job.classList.contains('on');
    jobs.forEach(j => open(j, false));
    open(job, wide.matches || !was);
    if (!wide.matches && !was) job.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' });
  }));
  wide.addEventListener('change', () => wide.matches && !$('.job.on') && open(jobs[0], true));

  // колесо крутится, ворота поднимаются
  const hero = $('.hero:not(.has-photo) #heroImg'), gate = $('.gate'), dock = $('.dock');
  let tick = false;
  const onScroll = () => {
    tick = false;
    if (hero && !calm && scrollY < innerHeight * 1.5) hero.style.transform = `rotate(${scrollY * 0.12}deg)`;
    const r = gate.getBoundingClientRect();
    gate.style.setProperty('--open', Math.min(1, Math.max(0, (innerHeight - r.top - r.height * .25) / (r.height * .6))).toFixed(3));
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e], o) => { if (e.isIntersecting) { e.target.classList.add('done'); o.disconnect(); } }, { threshold: .6 }).observe($('.straighten'));
    // нижняя панель не мешает первому экрану и финалу
    const seen = new Set();
    const io = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)); dock.classList.toggle('hide', seen.size > 0); }, { threshold: .15 });
    io.observe(gate); io.observe($('.hero .actions'));
  } else $('.straighten').classList.add('done');
})();
