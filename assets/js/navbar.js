(function(){
  'use strict';
  const menu = document.querySelector('#smg-menu');
  const navToggle = document.querySelector('.smg-nav-toggle');
  const searchBtn = document.querySelector('.smg-search');
  const searchPanel = document.querySelector('#smg-search-panel');

  // Mobile menu

  // Search panel (optional)
  if (searchBtn && searchPanel) {
    searchBtn.addEventListener('click', () => {
      const open = searchPanel.hidden === false;
      searchPanel.hidden = open;
      searchBtn.setAttribute('aria-expanded', (!open));
      if (!open) {
        const input = searchPanel.querySelector('input[type="search"]');
        if (input) setTimeout(() => input.focus(), 0);
      }
    });
  }
})();


// Smooth shrink/expand on scroll with direction awareness (rAF-throttled)
(function(){
  const header = document.querySelector('[data-js="smg-header"]');
  if (!header) return;

  const THRESHOLD = 10;           // px from top before compacting
  let lastY = window.scrollY || 0;
  let ticking = false;
  let compactOn = false;

  const apply = () => {
    const y = window.scrollY || document.documentElement.scrollTop || 0;

    // direction classes
    const dirDown = y > lastY;
    header.classList.toggle('is-scrolling-down',  dirDown);
    header.classList.toggle('is-scrolling-up',   !dirDown);

    // compact state
    const shouldCompact = y > THRESHOLD;
    if (shouldCompact !== compactOn) {
      compactOn = shouldCompact;
      header.classList.toggle('is-compact', compactOn);
    }

    lastY = y;
    ticking = false;
  };

  const onScroll = () => {
    if (!ticking) {
      requestAnimationFrame(apply);
      ticking = true;
    }
  };

  // initial + listeners (passive for perf)
  apply();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
})();

(function () {
  const header = document.querySelector('[data-js="smg-header"]');
  if (!header) return;

  const docEl = document.documentElement;
  const TOP_THRESHOLD = 1; // px — treat 0–1px as “at top”

  function setHdrVar() {
    const h = header.getBoundingClientRect().height || 0;
    docEl.style.setProperty('--hdrH', `${Math.round(h)}px`);
  }

  function apply() {
    const atTop = (window.scrollY || 0) <= TOP_THRESHOLD;
    header.classList.toggle('smg-header--over-hero', atTop);
  }

  // init
  setHdrVar();
  apply();

  // events
  window.addEventListener('scroll', apply, { passive: true });
  window.addEventListener('resize', () => { setHdrVar(); apply(); }, { passive: true });

  // if other code toggles .is-compact, recalc height
  new MutationObserver(() => { setHdrVar(); apply(); })
    .observe(header, { attributes: true, attributeFilter: ['class'] });
})();

(function(){
  const body      = document.body;
  const header    = document.querySelector('[data-js="smg-header"]');
  const menu      = document.querySelector('#smg-menu');
  const navToggle = document.querySelector('.smg-nav-toggle');
  if (!menu || !navToggle || !header) return;

  function setHdrVar(){
    const h = header.getBoundingClientRect().height || 0;
    document.documentElement.style.setProperty('--hdrH', h + 'px');
  }

  function openMenu(){
    menu.dataset.open = 'true';
    navToggle.setAttribute('aria-expanded', 'true');
    body.classList.add('nav-open');
    setHdrVar();
  }
  function closeMenu(){
    menu.dataset.open = 'false';
    navToggle.setAttribute('aria-expanded', 'false');
    body.classList.remove('nav-open');
    setHdrVar();
  }

  // Toggle button
  navToggle.addEventListener('click', () => {
    (menu.dataset.open === 'true' ? closeMenu : openMenu)();
  });

  // Close on link tap
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) closeMenu();
  });

  // Close on ESC
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.dataset.open === 'true') closeMenu();
  });

  // Maintain header height variable
  window.addEventListener('resize', setHdrVar, { passive:true });
  new MutationObserver(setHdrVar).observe(header, { attributes:true, attributeFilter:['class'] });

  // Initial measurement
  setHdrVar();
})();