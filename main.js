// Both languages are independently usable static pages. Keep deep links on a switch.
(() => {
  const root = document.documentElement;
  const langLink = document.querySelector('.lang');
  function preference(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
      return true;
    } catch { return null; }
  }
  const next = new URL(langLink.href);
  next.search = location.search;
  const requested = next.searchParams.get('lang');
  next.searchParams.delete('lang');
  if (root.lang === 'en' && requested !== 'en' && !preference('lang') && /^zh/i.test(navigator.language)) {
    next.hash = location.hash;
    location.replace(next.href);
    return;
  }
  langLink.addEventListener('click', (event) => {
    if (!preference('lang', langLink.dataset.langTo)) next.searchParams.set('lang', langLink.dataset.langTo);
    next.hash = location.hash;
    langLink.href = next.href;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    location.assign(next.href);
  });
  document.getElementById('year').textContent = new Date().getFullYear();

  const nav = document.querySelector('.nav');
  const toggle = nav.querySelector('.nav__toggle');
  const apps = nav.querySelector('.nav__item');
  const appToggle = apps.querySelector('button');
  const list = document.getElementById('app-menu');
  const mobile = matchMedia('(max-width: 920px)');
  let timer;

  function showApps(open) {
    clearTimeout(timer);
    appToggle.setAttribute('aria-expanded', String(open));
    list.hidden = !open;
  }
  function showMenu(open) {
    if (!open) showApps(false);
    nav.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  }
  toggle.addEventListener('click', (event) => {
    const open = !nav.classList.contains('is-open');
    showMenu(open);
    if (open && event.detail === 0) apps.querySelector('a').focus({ preventScroll: true });
  });
  appToggle.addEventListener('click', () => showApps(list.hidden));
  apps.addEventListener('pointerenter', (e) => {
    if (mobile.matches || e.pointerType !== 'mouse') return;
    clearTimeout(timer);
    timer = setTimeout(() => showApps(true), 160);
  });
  apps.addEventListener('pointerleave', (e) => {
    if (mobile.matches || e.pointerType !== 'mouse') return;
    clearTimeout(timer);
    if (!list.contains(document.activeElement)) timer = setTimeout(() => showApps(false), 180);
  });
  document.addEventListener('click', (e) => {
    if (!nav.contains(e.target) || e.target.closest('a')) showMenu(false);
    else if (!apps.contains(e.target)) showApps(false);
  });
  nav.addEventListener('focusout', (e) => {
    if (!e.relatedTarget) return;
    if (!nav.contains(e.relatedTarget)) showMenu(false);
    else if (!apps.contains(e.relatedTarget)) showApps(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!list.hidden) {
      showApps(false);
      appToggle.focus();
    } else if (nav.classList.contains('is-open')) {
      showMenu(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', () => showMenu(false));
  window.addEventListener('pageshow', () => showMenu(false));

  // Only mark a section while it crosses the reading line below the header.
  const links = [...nav.querySelectorAll('.nav__links > a,.nav__item > a,.contact-link')];
  function markSection() {
    const y = innerHeight * .33;
    const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const rects = links.map(a => document.querySelector(a.hash).getBoundingClientRect());
    links.forEach((a,i) => {
      let active = rects[i].top <= y && rects[i].bottom > y;
      if (bottom) active = a.hash === '#contact';
      if (active) a.setAttribute('aria-current', 'location');
      else a.removeAttribute('aria-current');
    });
  }
  let frame;
  function update() {
    if (frame) return;
    frame = requestAnimationFrame(() => { frame = null; markSection(); });
  }
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();

  // Switch the frontmost Orbit screen without moving the controls.
  const phones = [...document.querySelectorAll('.phones button')];
  const controls = document.querySelector('.view-controls');
  const options = [...controls.children];
  function select(index) {
    phones.forEach((phone, i) => {
      const selected = i === index;
      phone.dataset.slot = ['center','right','left'][(i - index + 3) % 3];
      phone.setAttribute('aria-pressed', String(selected));
      options[i].setAttribute('aria-pressed', String(selected));
    });
  }
  phones.forEach((phone, i) => {
    phone.addEventListener('click', () => select(i));
    options[i].addEventListener('click', () => select(i));
  });
  controls.hidden = false;
})();
