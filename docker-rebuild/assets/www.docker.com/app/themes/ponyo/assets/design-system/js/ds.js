/* ds.js: shared behaviours for every page. Framework-free. Each behaviour is a
   function on window.DS keyed off data-attributes, and DS.init() wires all of them.
   Load order: chrome.js (optional) -> ds.js -> page script.

   Hooks (data attributes) and what they do
     [data-theme-toggle]           Light/dark switch, persisted in localStorage('dh-mode').
     [data-nav]                    Site nav: mega menus, keyboard shortcuts, re-theme over dark bands.
                                   With a .subnav-wrap on the page the bar collapses on scroll down and returns on scroll up.
     [data-reveal] [data-delay]    Fade/slide in when scrolled into view (+ .in).
     [data-stagger] [data-check]   Reveal lists item by item.
     [data-code] [data-speed]      Typewriter text.
     [data-illo="name"]            Fetch assets/illustrations/name.svg and draw its strokes.
     .grid-bg                      Drifting grid with random orange boxes; click-drag draws one.
     [data-sine]                   Sine-wave canvas above the footer.
     [data-subnav]                 Scroll-spy for in-page navigation.
     [data-cycle-group]            Auto-cycling hover state across a card group.
     [data-gov] [data-gov-link]    Hover-switched panels with retyped code.
     [data-logo-ticker]            Draggable, auto-scrolling logo marquee.
     [data-href]                   Elements that open a URL on click.
     .stat__value / .bento__stat   Digits roll up into place on first view (data-count="off" opts out).
     [data-quote-rotator]          Quote panels crossfade in step with logo tabs; auto-advances with a progress line.
     [data-sec]                    Section-level scroll parallax (opt in per page via DS.init({sectionScroll:true})).
*/
(function () {
  const DS = window.DS = window.DS || {};
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  DS.reduce = reduce;

  /* Icons -------------------------------------------------------------------
     Two sets share one hook, <i data-icon="name"></i>, filled by DS.icons():
     - The Docker icon set (DS.GLYPHS): 65 filled glyphs in assets/icons/*.svg, 180×180 on fill currentColor, fetched once
       each and cached. Use these for features, concepts and tiles.
     - Lucide UI glyphs (DS.LUCIDE, lucide.dev, ISC): arrows, chevrons, copy, check, x, menu, drawn inline for chrome and
       buttons. A trailing → or ← in a button's text (and a lone arrow in an .icon-btn or .pager__arrow) becomes the
       matching arrow. DS.icon(name) returns Lucide markup synchronously; DS.glyph(name) resolves to glyph markup.
     Both scale with .icon's --icon-size (1em by default), so a glyph is sized by its container, never by the file. */
  const GLYPHS = ['alert', 'bell', 'bolt', 'book', 'bookmark', 'bug', 'burst', 'calendar', 'camera', 'chart', 'chat', 'check-circle', 'chip', 'clipboard', 'clock', 'cloud', 'code', 'container', 'database', 'document', 'download', 'edit', 'extensions', 'eye', 'filter', 'firewall', 'flag', 'globe', 'grids', 'heart', 'home', 'hub', 'key', 'layers', 'lightbulb', 'link', 'location', 'lock', 'loop', 'mail', 'network', 'play', 'plug', 'puzzle', 'robot', 'rocket', 'scale', 'search', 'server', 'settings', 'share', 'shield', 'shield-check', 'sliders', 'sparkle', 'star', 'tag', 'terminal', 'toggle', 'tools', 'trash', 'trophy', 'users', 'video', 'workflow'];
  const LUCIDE = {
    'arrow-right': '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
    'arrow-left': '<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>',
    'arrow-up-right': '<path d="M7 7h10v10"/><path d="M7 17 17 7"/>',
    'arrow-up': '<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>',
    'arrow-down': '<path d="M12 5v14"/><path d="m19 12-7 7-7-7"/>',
    'corner-down-right': '<path d="m15 10 5 5-5 5"/><path d="M4 4v7a4 4 0 0 0 4 4h12"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'external-link': '<path d="M15 3h6v6"/><path d="M10 14 21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
    'check': '<path d="M20 6 9 17l-5-5"/>',
    'mouse-pointer-2': '<path d="M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z"/>',
    'x': '<path d="M18 6 6 18"/><path d="m6 6 12 12"/>',
    'menu': '<path d="M4 12h16"/><path d="M4 18h16"/><path d="M4 6h16"/>'
  };
  DS.LUCIDE = LUCIDE; DS.GLYPHS = GLYPHS;
  DS.icon = name => LUCIDE[name] ? `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${LUCIDE[name]}</svg>` : '';
  const glyphCache = {};
  // Base for asset fetches before DS.init sets one: the folder this script was loaded from (…/js/ds.js → …/).
  const scriptBase = (document.currentScript && document.currentScript.src) ? document.currentScript.src.replace(/js\/ds\.js.*$/, '') : '';
  DS.glyph = name => {
    if (!GLYPHS.includes(name)) return Promise.resolve('');
    if (!glyphCache[name]) glyphCache[name] = fetch((DS.base || scriptBase) + 'assets/icons/' + name + '.svg').then(r => r.ok ? r.text() : '').catch(() => '').then(svg => { if (!svg) delete glyphCache[name]; return svg; });  // a miss is not cached, so a later pass can retry
    return glyphCache[name];
  };
  DS.icons = function (root) {
    root = root || document;
    $$('[data-icon]', root).forEach(el => {
      const n = el.getAttribute('data-icon'); if (el.firstElementChild) return; el.classList.add('icon');
      if (LUCIDE[n]) el.innerHTML = DS.icon(n);
      else if (GLYPHS.includes(n)) { el.classList.add('icon--glyph'); DS.glyph(n).then(svg => { if (!el.firstElementChild) el.innerHTML = svg; }); }
    });
    $$('.icon-btn, .pager__arrow, .btn', root).forEach(b => {
      if (b.querySelector('.icon')) return;
      // Replace a trailing or lone arrow glyph with the Lucide arrow (buttons written as "Get started →").
      const t = b.lastChild; if (!t || t.nodeType !== 3) return;
      const m = /\s*([→←])\s*$/.exec(t.nodeValue); if (!m) return;
      t.nodeValue = t.nodeValue.replace(/\s*[→←]\s*$/, '');
      const i = document.createElement('i'); i.className = 'icon'; i.innerHTML = DS.icon(m[1] === '→' ? 'arrow-right' : 'arrow-left'); b.appendChild(i);
      if (!t.nodeValue.trim()) t.remove();
    });
  };

  /* Theme ---------------------------------------------------------------- */
  DS.theme = {
    get() { return document.documentElement.getAttribute('data-theme') || 'light'; },
    set(mode, persist) {
      const de = document.documentElement;
      de.classList.add('mode-swap');
      de.setAttribute('data-theme', mode);
      $$('[data-theme-toggle]').forEach(b => b.setAttribute('aria-checked', mode === 'dark' ? 'true' : 'false'));
      if (persist !== false) { try { localStorage.setItem('dh-mode', mode); } catch (e) {} }
      requestAnimationFrame(() => requestAnimationFrame(() => de.classList.remove('mode-swap')));
      document.dispatchEvent(new CustomEvent('ds:theme', { detail: { mode } }));
    },
    toggle() { DS.theme.set(DS.theme.get() === 'dark' ? 'light' : 'dark'); },
    init() {
      let stored = null; try { stored = localStorage.getItem('dh-mode'); } catch (e) {}
      const mode = stored || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', mode);
      $$('[data-theme-toggle]').forEach(b => { b.setAttribute('aria-checked', mode === 'dark' ? 'true' : 'false'); b.addEventListener('click', DS.theme.toggle); });
    }
  };

  /* Site nav --------------------------------------------------------------- */
  DS.nav = function () {
    const nav = $('[data-nav]'); if (!nav || nav.__init) return; nav.__init = true;
    const menu = $('[data-topmenu]', nav), panels = $$('[data-menu-panel]', nav), links = $$('[data-menu]', nav);
    let open = null;
    const show = key => {
      open = key;
      panels.forEach(p => { p.hidden = p.getAttribute('data-menu-panel') !== key; });
      links.forEach(l => l.setAttribute('aria-expanded', l.getAttribute('data-menu') === key ? 'true' : 'false'));
      if (menu) key ? menu.setAttribute('data-open', '') : menu.removeAttribute('data-open');
    };
    const close = () => open && show(null);
    // Hamburger drawer (links below lg, plus the action buttons below sm).
    const burger = $('[data-nav-burger]', nav), drawer = $('[data-nav-drawer]', nav);
    const setDrawer = on => { if (!burger || !drawer) return; on ? drawer.setAttribute('data-open', '') : drawer.removeAttribute('data-open'); on ? nav.setAttribute('data-drawer-open', '') : nav.removeAttribute('data-drawer-open'); burger.setAttribute('aria-expanded', on ? 'true' : 'false'); };
    if (burger && drawer) {
      burger.addEventListener('click', () => setDrawer(!drawer.hasAttribute('data-open')));
      drawer.addEventListener('click', e => { if (e.target.closest('a')) setDrawer(false); });
      addEventListener('resize', () => { if (innerWidth >= 1024) setDrawer(false); });
      window.addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });
    }
    links.forEach(l => { l.addEventListener('mouseenter', () => show(l.getAttribute('data-menu'))); l.addEventListener('focus', () => show(l.getAttribute('data-menu'))); });
    $$('.nav__link:not([data-menu]), .nav__actions', nav).forEach(el => el.addEventListener('mouseenter', close));
    nav.addEventListener('mouseleave', close);
    if (menu) menu.addEventListener('click', e => { if (e.target.closest('a')) close(); });
    // Keyboard: [P] [S] [R] [B] [D] jump or open menus; Escape closes.
    window.addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
      const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.key === 'Escape') { close(); return; }
      const a = $('a[data-key="' + e.key.toUpperCase() + '"]', nav); if (!a) return;
      e.preventDefault();
      const m = a.getAttribute('data-menu');
      if (m) { open === m ? close() : show(m); return; }
      const href = a.getAttribute('href');
      if (!href || href === '#') window.scrollTo({ top: 0, behavior: 'smooth' }); else { window.location.href = a.href; }
    });
    // Over a dark band in light mode, re-theme the bar. Dark elements that are not
    // full bands (e.g. dark cards inside a light section) opt out with data-nav-ignore.
    const darkBands = () => $$('.theme-dark:not(.footer):not([data-footer]), [data-nav-dark]').filter(el => !el.closest('[data-nav-ignore]'));
    const primaryBands = () => $$('.theme-primary, [data-nav-primary]').filter(el => !el.closest('[data-nav-ignore]'));
    const upd = () => {
      const r = nav.getBoundingClientRect(), mid = r.top + 12 + 28;
      const over = darkBands().some(el => { const b = el.getBoundingClientRect(); return b.top <= mid && b.bottom >= mid; });
      // Over a Docker-blue band (.theme-primary) the bar tints blue instead; that wins over the dark state.
      const overPrimary = primaryBands().some(el => { const b = el.getBoundingClientRect(); return b.top <= mid && b.bottom >= mid; });
      const sw = $('.subnav-wrap');
      [nav, sw].forEach(el => { if (!el) return; over && !overPrimary ? el.setAttribute('data-over-dark', '') : el.removeAttribute('data-over-dark'); overPrimary ? el.setAttribute('data-over-primary', '') : el.removeAttribute('data-over-primary'); });
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
    // Current page: the link whose file name matches the page gets aria-current="page" (CSS draws the square marker).
    const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    $$('.nav__link, .nav__drawer-link', nav).forEach(a => { const file = (a.getAttribute('href') || '').split(/[?#]/)[0].split('/').pop().toLowerCase(); if (file && file === here) a.setAttribute('aria-current', 'page'); });
  };

  /* Reveal observer -------------------------------------------------------- */
  let io;
  DS.observe = function () {
    if (!io) {
      io = new IntersectionObserver(entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target, delay = +el.getAttribute('data-delay') || 0;
          if (el.hasAttribute('data-code')) setTimeout(() => DS.typeIn(el), delay);
          else setTimeout(() => { el.classList.add('in'); if (el.hasAttribute('data-illo')) setTimeout(() => el.setAttribute('data-drawn', ''), 1700); }, delay);  // data-drawn: the draw-in transition is over, so later dash changes (hover march) do not re-trigger it
          io.unobserve(el);
        }
      }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });
    }
    $$('[data-reveal]:not(.in), [data-stagger]:not(.in), [data-check]:not(.in), [data-code]:not(.in), [data-illo][data-loaded]:not(.in)').forEach(el => io.observe(el));
  };

  /* Square-on-scroll corners --------------------------------------------------
     [data-square-on-scroll] (hero bands with rounded bottom corners): the corner radius eases from its CSS value to 0
     over the first data-square-on-scroll="320" px of page scroll, so the band squares off as the page moves on. */
  DS.squareOnScroll = function () {
    const els = $$('[data-square-on-scroll]').filter(el => !el.__sq); if (!els.length) return;
    els.forEach(el => { el.__sq = true; el.__r0 = parseFloat(getComputedStyle(el).borderBottomLeftRadius) || 0; });
    const upd = () => $$('[data-square-on-scroll]').forEach(el => {
      const range = +el.getAttribute('data-square-on-scroll') || 320, t = Math.min(1, Math.max(0, scrollY / range)), r = (el.__r0 || 0) * (1 - t) * (1 - t);
      el.style.borderBottomLeftRadius = el.style.borderBottomRightRadius = r.toFixed(1) + 'px';
    });
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  };

  /* Nav collapse ------------------------------------------------------------ */
  // Pages with a sub-nav: at the top of the page only the nav bar shows; the first scroll pops the sub-nav row out beneath
  // it, scrolling on tucks the nav bar away (leaving the sub-nav alone), and any scroll up brings the bar straight back. It stays open near the top of the page, while a mega menu or the drawer
  // is open, and while focus is inside the nav. The motion itself is CSS (.nav[data-collapsed]).
  DS.navCollapse = function () {
    const nav = $('[data-nav]'), sub = $('.subnav-wrap'); if (!nav || !sub || nav.__collapse) return; nav.__collapse = true;
    let last = scrollY, acc = 0;
    const set = on => { on ? nav.setAttribute('data-collapsed', '') : nav.removeAttribute('data-collapsed'); };
    const busy = () => nav.hasAttribute('data-drawer-open') || $('[data-topmenu][data-open]', nav) || nav.contains(document.activeElement);
    const upd = () => {
      const y = scrollY, dy = y - last; last = y;
      // The sub-nav row is tucked away at the top of the page and pops out as soon as the page scrolls.
      y > 8 ? nav.setAttribute('data-subnav-open', '') : nav.removeAttribute('data-subnav-open');
      if (busy() || y < 320) { set(false); acc = 0; return; }
      acc = (dy >= 0) === (acc >= 0) ? acc + dy : dy;   // run of movement in one direction
      if (acc > 64) set(true); else if (acc < -8) set(false);
    };
    addEventListener('scroll', upd, { passive: true }); upd();
    nav.addEventListener('focusin', () => set(false));
    nav.addEventListener('pointerenter', () => set(false));
  };

  /* Odometer --------------------------------------------------------------- */
  // Big numbers roll up into place the first time they scroll into view: every digit becomes a column of
  // 0..n that slides up to n (later digits take a little longer), runs of letters and symbols stay put as one span. The full
  // value is kept in a visually hidden span for assistive tech. Reduced motion shows the final value at once.
  DS.countUp = function () {
    $$('.stat__value, .bento__stat').forEach(el => {
      if (el.__odo || el.getAttribute('data-count') === 'off' || el.children.length) return;
      const text = el.textContent.trim(); if (!/\d/.test(text)) return; el.__odo = true;
      el.textContent = ''; el.classList.add('odo-host');
      // notranslate: the text is already translated server-side; keep Smartling's client script from re-translating the injected spans.
      const sr = document.createElement('span'); sr.className = 'odo__sr notranslate'; sr.setAttribute('translate', 'no'); sr.textContent = text; el.appendChild(sr);
      const vis = document.createElement('span'); vis.className = 'odo__vis notranslate'; vis.setAttribute('translate', 'no'); vis.setAttribute('aria-hidden', 'true'); el.appendChild(vis);
      let i = 0;
      for (const ch of text.match(/\d|\D+/g)) {
        if (!/\d/.test(ch)) { const s = document.createElement('span'); s.textContent = ch; vis.appendChild(s); continue; }
        const n = +ch, col = document.createElement('span'), strip = document.createElement('span');
        col.className = 'odo'; strip.className = 'odo__strip'; strip.style.setProperty('--odo-n', n);
        strip.style.transitionDuration = (0.9 + 0.18 * i++) + 's';
        for (let k = 0; k <= n; k++) { const d = document.createElement('span'); d.textContent = k; strip.appendChild(d); }
        col.appendChild(strip); vis.appendChild(col);
      }
      if (reduce()) { el.classList.add('odo-done'); return; }
      new IntersectionObserver(([e], o) => {
        if (!e.isIntersecting) return; o.disconnect();
        void el.offsetWidth; el.classList.add('odo-done');   // reflow first so the strips start from 0
      }, { threshold: 0.3 }).observe(el);
    });
  };

  /* Quote rotator ----------------------------------------------------------- */
  // [data-quote-rotator="ms"]: a card whose [data-quote-panel]s crossfade in step with its [data-quote-tab] logos.
  // Auto-advances every ms (default 6000) with a progress line in the active tab while in view; hovering or
  // focusing a tab selects it and holds; arrow keys move between tabs. Reduced motion: no auto-advance.
  DS.quoteRotator = function () {
    $$('[data-quote-rotator]').forEach(root => {
      if (root.__init) return; root.__init = true;
      const panels = $$('[data-quote-panel]', root), tabs = $$('[data-quote-tab]', root);
      if (!panels.length || panels.length !== tabs.length) return;
      const DUR = +root.getAttribute('data-quote-rotator') || 6000;
      let idx = 0, p = 0, hold = false, vis = false, last = performance.now();
      const set = i => {
        idx = i; p = 0;
        panels.forEach((pl, k) => { pl.classList.toggle('is-active', k === i); pl.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
        tabs.forEach((t, k) => { t.setAttribute('aria-selected', k === i ? 'true' : 'false'); t.tabIndex = k === i ? 0 : -1; t.style.setProperty('--p', 0); });
      };
      tabs.forEach((t, k) => {
        t.addEventListener('pointerenter', () => { hold = true; if (idx !== k) set(k); });
        t.addEventListener('pointerleave', () => { hold = false; p = 0; });
        t.addEventListener('focus', () => { hold = true; if (idx !== k) set(k); });
        t.addEventListener('blur', () => { hold = false; p = 0; });
        t.addEventListener('click', () => set(k));
        t.addEventListener('keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); tabs[(k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length].focus(); });
      });
      new IntersectionObserver(es => es.forEach(e => { vis = e.isIntersecting; last = performance.now(); }), { threshold: 0.4 }).observe(root);
      set(0);
      const tick = now => {
        if (!root.isConnected) return; const dt = Math.min(100, now - last); last = now;
        if (vis && !reduce()) { if (hold) p = 1; else { p += dt / DUR; if (p >= 1) set((idx + 1) % tabs.length); } tabs[idx].style.setProperty('--p', Math.min(1, p)); }
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  };

  /* Typewriter ------------------------------------------------------------- */
  DS.typeIn = function (el) {
    if (reduce()) { el.classList.add('in'); return; }
    if (!el.__chars) {
      const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = []; let n;
      while ((n = walker.nextNode())) if (n.nodeValue.trim()) nodes.push(n);
      for (const t of nodes) {
        const frag = document.createDocumentFragment();
        for (const ch of t.nodeValue) { const s = document.createElement('span'); s.setAttribute('data-ch', ''); s.textContent = ch; frag.appendChild(s); }
        t.parentNode.replaceChild(frag, t);
      }
      el.__chars = $$('[data-ch]', el);
    }
    const chars = el.__chars; let i = 0;
    const step = () => { for (let k = 0; k < 3 && i < chars.length; k++) chars[i++].classList.add('on'); if (i < chars.length) setTimeout(step, +el.getAttribute('data-speed') || 14); else el.classList.add('in'); };
    step();
  };
  DS.retype = function (panel) {
    if (!panel || reduce()) return;
    const tok = (DS.__retype = (DS.__retype || 0) + 1);
    $$('[data-code]', panel).forEach((el, idx) => {
      if (!el.__chars) DS.typeIn(el);
      const chars = el.__chars; chars.forEach(c => c.classList.remove('on')); el.classList.remove('in');
      let i = 0;
      const step = () => { if (tok !== DS.__retype) return; for (let k = 0; k < 3 && i < chars.length; k++) chars[i++].classList.add('on'); if (i < chars.length) setTimeout(step, +el.getAttribute('data-speed') || 14); else el.classList.add('in'); };
      setTimeout(step, 150 + idx * 300);
    });
  };

  /* Illustrations ---------------------------------------------------------- */
  /* .card__illo drawings: the shared SVGs carry bleed in their viewBoxes (they were drawn to sit top-right of a card), so
     the box is refitted to the drawing itself and the drawing centres in its slot. */
  DS.fitIllo = function (svg) { if (!svg || svg.__fit) return; try { const b = svg.getBBox(); if (!b.width) return; const p = 2; svg.setAttribute('viewBox', [b.x - p, b.y - p, b.width + 2 * p, b.height + 2 * p].join(' ')); svg.removeAttribute('width'); svg.removeAttribute('height'); svg.__fit = true; } catch (e) {} };
  DS.illos = async function (base) {
    base = base || DS.base || '';
    for (const il of $$('[data-illo]:not([data-loaded])')) {
      il.setAttribute('data-loaded', '');
      try {
        /* Ponyo local patch (2026-11-10): guard against 404 → `il.innerHTML = r.text()` injecting the server's 404
           page into the card. Re-apply on DS resync — see "Local DS patches" in the rebrand-ponyo-page-blocks skill (SKILL.md). */
        const r = await fetch(base + 'assets/illustrations/' + il.getAttribute('data-illo') + '.svg');
        if (!r.ok) throw new Error('illo ' + r.status);
        const svg = await r.text();
        if (svg.slice(0, 200).indexOf('<svg') < 0) throw new Error('illo not svg');
        il.innerHTML = svg;
        if (il.classList.contains('card__illo')) DS.fitIllo(il.querySelector('svg'));
        $$('[data-draw]', il).forEach((p, i) => { let L = 100; try { L = Math.ceil(p.getTotalLength()) + 2; } catch (e) {} p.style.setProperty('--L', L + 'px'); p.style.transitionDelay = (i * 45) + 'ms'; });
        requestAnimationFrame(DS.observe);
      } catch (e) {}
    }
  };

  /* Grid background -------------------------------------------------------- */
  DS.grids = function () {
    $$('.grid-bg').forEach(host => {
      if (host.__init) return; host.__init = true;
      let lines = $('.grid-bg__lines', host), marks = $('.grid-bg__marks', host);
      if (!lines) { lines = document.createElement('div'); lines.className = 'grid-bg__lines'; host.appendChild(lines); }
      if (!marks) { marks = document.createElement('div'); marks.className = 'grid-bg__marks'; host.appendChild(marks); }
      const C = 32; let ox = 0, oy = 0, last = performance.now(), raf = 0, vis = true;
      const step = now => { const dt = Math.min(100, now - last) / 1000; last = now; if (!reduce()) { ox += dt * 1.6; oy += dt * 0.8; } lines.style.backgroundPosition = ox + 'px ' + oy + 'px'; marks.style.transform = 'translate(' + ox + 'px,' + oy + 'px)'; raf = vis ? requestAnimationFrame(step) : 0; };
      new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !raf) { last = performance.now(); raf = requestAnimationFrame(step); } }).observe(host);
      const makeBox = (cx, cy, wc, hc, fade) => {
        const el = document.createElement('div'); el.className = 'grid-bg__box';
        el.style.cssText = 'left:' + cx * C + 'px;top:' + cy * C + 'px;width:' + wc * C + 'px;height:' + hc * C + 'px;transition-duration:' + fade + 's';
        for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const d = document.createElement('div'); d.className = 'grid-bg__dot'; d.style.left = x ? 'calc(100% - 2px)' : '1px'; d.style.top = y ? 'calc(100% - 2px)' : '1px'; el.appendChild(d); }
        marks.appendChild(el); return el;
      };
      const spawn = () => {
        if (vis && !document.hidden && $$(':scope > .grid-bg__box:not([data-drawn])', marks).length < 2) {
          const W = host.clientWidth, H = host.clientHeight, wc = 1 + Math.floor(Math.random() * 3), hc = 1 + Math.floor(Math.random() * 2);
          const cx = Math.floor((Math.random() * (W - wc * C) - ox) / C), cy = Math.floor((Math.random() * (H - hc * C) - oy) / C);
          const el = makeBox(cx, cy, wc, hc, 0.9);
          requestAnimationFrame(() => requestAnimationFrame(() => { el.style.opacity = '1'; }));
          setTimeout(() => { el.style.opacity = '0'; setTimeout(() => el.remove(), 1000); }, 2600 + Math.random() * 2000);
        }
        setTimeout(spawn, 4000 + Math.random() * 5000);
      };
      setTimeout(spawn, 1500);
      // Click-drag on the section draws a box that fades out on release.
      const sect = host.closest('section') || host.parentElement; let drag = null;
      const cellAt = e => { const r = host.getBoundingClientRect(); return [Math.floor((e.clientX - r.left - ox) / C), Math.floor((e.clientY - r.top - oy) / C)]; };
      sect.addEventListener('mousedown', e => {
        if (e.button !== 0 || e.target.closest('a,button,h1,h2,h3,p,input,label,summary,[data-no-draw]')) return;
        const [x, y] = cellAt(e); const el = makeBox(x, y, 1, 1, 0.15); el.setAttribute('data-drawn', ''); el.style.opacity = '1'; drag = { x, y, el }; e.preventDefault();
      });
      window.addEventListener('mousemove', e => { if (!drag) return; const [x, y] = cellAt(e); const cx = Math.min(drag.x, x), cy = Math.min(drag.y, y); drag.el.style.left = cx * C + 'px'; drag.el.style.top = cy * C + 'px'; drag.el.style.width = (Math.abs(x - drag.x) + 1) * C + 'px'; drag.el.style.height = (Math.abs(y - drag.y) + 1) * C + 'px'; });
      window.addEventListener('mouseup', () => { if (!drag) return; const el = drag.el; drag = null; setTimeout(() => { el.style.transitionDuration = '1.2s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 1300); }, 500); });
    });
  };

  /* Footer sine wave ------------------------------------------------------- */
  /* Footer wordmark ------------------------------------------------------- */
  /* Writes --footer-p (0..1) on [data-footer]: 0 when the footer's top reaches the bottom of the
     viewport, 1 when its bottom does (the end of the page). CSS slides the "docker" wordmark up
     from behind the panel with it. */
  DS.footerMark = function () {
    const f = $('[data-footer]'); if (!f || f.__mark) return; f.__mark = true;
    if (reduce()) { f.style.setProperty('--footer-p', '1'); return; }
    const update = () => {
      const r = f.getBoundingClientRect(), vh = innerHeight;
      const lin = Math.min(1, Math.max(0, (vh - r.top) / Math.min(r.height, vh)));
      // The wordmark holds low until 15% of the footer is in view, then rises on a smoothstep and is home by 70%, so the
      // movement happens while the footer is on screen and reads as a brisk rise rather than a pop. The layer's CSS
      // transition (components.css) blends the per-scroll steps.
      const t = Math.min(1, Math.max(0, (lin - 0.15) / 0.55)), p = t * t * (3 - 2 * t);
      f.style.setProperty('--footer-p', p.toFixed(4));
    };
    addEventListener('scroll', update, { passive: true }); addEventListener('resize', update); update();
  };

  DS.sine = function () {
    const c = $('[data-sine]'), f = $('[data-footer]'); if (!c || !f || c.__init) return; c.__init = true;
    const ctx = c.getContext('2d');
    const L = [{ a: 1, f: 2.2, sp: 0.0016, ph: 0 }, { a: 0.75, f: 3.1, sp: -0.0022, ph: 1.7 }, { a: 0.5, f: 4.4, sp: 0.003, ph: 3.4 }];
    let w = 0, h = 0, dpr = 1, k = 0, raf = 0, vis = true, last = 0, t = 0, mouseY = null;
    const fill = () => getComputedStyle(f).backgroundColor || '#101010';
    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, w, h);
      const mid = h - 50, A = 6 + 4 * k;
      const yAt = (l, x) => { const u = x / w, env = 0.6 + 0.4 * Math.sin(u * 5 + t * 0.0007 + l.ph); return mid - A * l.a * env * Math.sin(u * l.f * 6.2832 + t * l.sp + l.ph); };
      const edge = new Path2D(); edge.moveTo(0, h + 1); for (let x = 0; x <= w + 4; x += 4) edge.lineTo(x, yAt(L[0], x)); edge.lineTo(w + 4, h + 1); edge.closePath();
      ctx.fillStyle = fill(); ctx.fill(edge);
      if (DS.theme.get() === 'dark') { ctx.beginPath(); for (let x = 0; x <= w + 4; x += 4) { const y = yAt(L[0], x); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = 'rgba(255,253,250,0.18)'; ctx.lineWidth = 1; ctx.stroke(); }
    };
    const resize = () => { const r = c.getBoundingClientRect(); w = r.width; h = r.height; dpr = Math.min(devicePixelRatio || 1, 2); c.width = w * dpr; c.height = h * dpr; draw(); };
    const loop = now => { raf = 0; if (!vis) return; const dt = Math.min(now - last, 50); last = now; const cr = c.getBoundingClientRect(), fr = f.getBoundingClientRect(), hov = mouseY != null && mouseY >= cr.top + 20 && mouseY <= fr.bottom; k += ((hov ? 1 : 0) - k) * Math.min(1, dt / 220); t += dt * (1 + k * 3.2); draw(); raf = requestAnimationFrame(loop); };
    new ResizeObserver(resize).observe(c); resize();
    new IntersectionObserver(([e]) => { vis = e.isIntersecting; if (vis && !reduce() && !raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }).observe(c);
    window.addEventListener('pointermove', e => { mouseY = e.clientY; }, { passive: true }); document.addEventListener('pointerleave', () => { mouseY = null; });
    document.addEventListener('ds:theme', draw);
  };

  /* Sub-nav scroll spy ----------------------------------------------------- */
  DS.subnav = function () {
    const nav = $('[data-subnav]'); if (!nav || nav.__init) return; nav.__init = true;
    const links = $$('a[href^="#"]', nav), ids = links.map(a => a.getAttribute('href').slice(1));
    // The links sit in .subnav__scroll, a row that scrolls sideways inside the bar when it is wider than the screen, so
    // the bar itself never runs past the nav. Keep the active link in view by centring it whenever the active section
    // changes, and flag which side has more (data-more / data-less) so CSS can feather that edge.
    const row = $('.subnav__scroll', nav) || nav;
    const flags = () => { const can = row.scrollWidth > row.clientWidth + 1; row.toggleAttribute('data-more', can && row.scrollLeft < row.scrollWidth - row.clientWidth - 2); row.toggleAttribute('data-less', can && row.scrollLeft > 2); };
    row.addEventListener('scroll', flags, { passive: true });
    let shown = null;
    const reveal = a => {
      flags();
      if (!a || a === shown || row.scrollWidth <= row.clientWidth + 1) { shown = a; return; }
      shown = a;
      const left = row.scrollLeft + (a.getBoundingClientRect().left - row.getBoundingClientRect().left) - (row.clientWidth - a.offsetWidth) / 2;
      row.scrollTo({ left: Math.max(0, Math.min(left, row.scrollWidth - row.clientWidth)), behavior: reduce() ? 'auto' : 'smooth' });
    };
    const upd = () => {
      const y = scrollY + 140; let cur = null;
      ids.forEach(id => { const s = document.getElementById(id); if (s && s.offsetTop <= y) cur = id; });
      let active = null;
      links.forEach(a => { const on = a.getAttribute('href') === '#' + cur; on ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'); if (on) active = a; });
      reveal(active);
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  };

  /* Banner above the nav: close collapses the strip and remembers the id ------ */
  DS.banners = function () {
    $$('.banner').forEach(b => {
      if (b.__init) return; b.__init = true;
      const id = b.getAttribute('data-banner'), key = id && 'ds-banner:' + id;
      const gone = false;  // not remembered (see chrome.js): the strip returns on the next load
      if (gone) { b.remove(); return; }
      // The strip is only meant for the top of the page: it leaves as soon as the page scrolls, and when the page comes
      // back to the very top it waits a beat and slides back down into its slot (the same on load).
      let topT = 0;
      // The strip is out of the flow; the nav bar is eased down by its height while it is showing (--banner-shift on <html>).
      const root = document.documentElement;
      // The backdrop behind the eased-down page (body::before) takes the colour of the page's first band, so the strip of
      // viewport the page vacates while it moves is painted as that band continuing, not as a different surface.
      const bandColor = () => { const s = document.querySelector('section'); const c = s && getComputedStyle(s).backgroundColor; return c && !/^rgba\(.*,\s*0\)$/.test(c) && c !== 'transparent' ? c : getComputedStyle(document.body).backgroundColor; };
      const show = on => { b.classList.toggle('is-away', !on); root.style.setProperty('--banner-shift', on ? (b.offsetHeight - 1) + 'px' : '0px'); /* 1px short: the strip overlaps the page edge, so no sub-pixel seam opens between them while they move */ root.style.setProperty('--banner-bg', bandColor()); };
      const place = () => {
        if (scrollY > 8) { clearTimeout(topT); topT = 0; show(false); }
        else if (!topT && b.classList.contains('is-away')) topT = setTimeout(() => { topT = 0; if (scrollY <= 8) show(true); }, 650);
      };
      if (key) {  // only the page strip (data-banner) scrolls away and shifts the page; an inline .banner--inline (docs) stays put
        show(false); place(); addEventListener('scroll', place, { passive: true });
        addEventListener('resize', () => { if (!b.classList.contains('is-away')) show(true); });
      }
      const close = $('[data-banner-close]', b); if (!close) return;
      close.addEventListener('click', () => {
        if (key) root.style.setProperty('--banner-shift', '0px');
        const done = () => b.remove();
        if (reduce()) return done();
        b.style.height = b.offsetHeight + 'px'; void b.offsetHeight;   // fix the height so the collapse can animate from it
        b.classList.add('is-closing'); b.style.height = '0px'; b.style.minHeight = '0'; b.style.paddingBlock = '0';
        b.addEventListener('transitionend', done, { once: true }); setTimeout(done, 600);
      });
    });
  };

  /* Hover-switched panels (governance / OS pickers) -------------------------- */
  DS.panels = function () {
    document.addEventListener('pointerover', e => {
      const g = e.target.closest && e.target.closest('[data-gov-link]'); if (!g || g.hasAttribute('data-active')) return;
      const sec = g.closest('[data-gov]'); if (!sec) return;
      $$('[data-gov-link][data-active]', sec).forEach(x => x.removeAttribute('data-active')); g.setAttribute('data-active', '');
      const key = g.getAttribute('data-gov-key'); if (key) { sec.setAttribute('data-gov-sel', key); DS.retype($('[data-gov-panel="' + key + '"]', sec)); }
    });
    document.addEventListener('click', e => {
      const g = e.target.closest && e.target.closest('[data-gov-link]'); if (!g) return;
      const sec = g.closest('[data-gov]'); if (!sec) return;
      $$('[data-gov-link][data-active]', sec).forEach(x => x.removeAttribute('data-active')); g.setAttribute('data-active', '');
      const key = g.getAttribute('data-gov-key'); if (key) { sec.setAttribute('data-gov-sel', key); DS.retype($('[data-gov-panel="' + key + '"]', sec)); }
    });
  };

  /* Logo ticker -------------------------------------------------------------- */
  /* Logo swap (see components.css). Cells show the first N logos; the rest wait in a pool. Round-robin, one cell at a
     time: the new logo rises in while the old one lifts out, then the old one joins the back of the pool. */
  DS.logoSwap = function () {
    $$('[data-logo-swap]').forEach(root => {
      if (root.__swap) return; root.__swap = true;
      const logos = $$(':scope > img', root), n = Math.max(1, +root.dataset.cells || 5); if (logos.length < 2) return;
      const cells = [];
      for (let i = 0; i < n; i++) { const c = document.createElement('div'); c.className = 'logo-swap__cell'; root.appendChild(c); cells.push(c); }
      const pool = logos.slice();
      cells.forEach(c => { const img = pool.shift(); if (img) { c.appendChild(img); img.classList.add('is-in'); } });
      /* Ponyo local patch: detach leftover pool imgs from the DOM so .logo-swap > .logo-swap__cell nth-child counting
         isn't off-by-one on tablet/mobile until the first swap re-parents them. Pool array still holds the refs. */
      pool.forEach(img => img.remove());
      if (!pool.length || reduce()) return;
      let k = 0, visible = true, timer = null;
      const period = +root.dataset.period || 2600;
      const swap = () => {
        if (!visible || document.hidden) return;
        const cell = cells[k++ % cells.length], out = $('img.is-in', cell), inn = pool.shift(); if (!inn) return;
        if (out) { out.classList.remove('is-in'); out.classList.add('is-out'); }
        inn.classList.remove('is-out'); cell.appendChild(inn); void inn.offsetWidth; inn.classList.add('is-in');
        setTimeout(() => { if (out) { out.remove(); out.classList.remove('is-out'); pool.push(out); } }, 650);
      };
      timer = setInterval(swap, period);
      new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; }), { threshold: 0.1 }).observe(root);
    });
  };

  DS.logoTicker = function () {
    const wrap = $('[data-logo-ticker]'), track = wrap && $('[data-logo-track]', wrap);
    if (!wrap || !track || wrap.__init) return; wrap.__init = true;
    let x = 0, target = 1, speed = 1, dragging = false, lastX = 0, lastT = 0, fling = 0, half = 0, last = performance.now();
    const BASE = 40;
    // The markup carries one set of logos duplicated once. One set is the loop length; clone it
    // until the track covers the viewport plus a full set, so a wide screen never shows a gap.
    const set = [...track.children].slice(0, Math.ceil(track.children.length / 2));
    const fill = () => {
      const setW = set.reduce((w, el) => w + el.getBoundingClientRect().width, 0); if (!setW) return;
      const need = wrap.clientWidth + setW;
      while (track.scrollWidth < need) set.forEach(el => track.appendChild(el.cloneNode(true)));
      half = setW;
    };
    const measure = () => fill(); measure(); new ResizeObserver(measure).observe(wrap);
    wrap.addEventListener('pointerenter', () => { target = 0.15; }); wrap.addEventListener('pointerleave', () => { target = 1; });
    wrap.addEventListener('pointerdown', e => { dragging = true; fling = 0; lastX = e.clientX; lastT = e.timeStamp; wrap.style.cursor = 'grabbing'; wrap.setPointerCapture(e.pointerId); });
    const end = () => { if (!dragging) return; dragging = false; wrap.style.cursor = 'grab'; };
    wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', end);
    wrap.addEventListener('pointermove', e => { if (!dragging) return; const dx = e.clientX - lastX, dt = Math.max(1, e.timeStamp - lastT); x -= dx; fling = -dx / dt * 1000; lastX = e.clientX; lastT = e.timeStamp; });
    wrap.addEventListener('click', e => { if (Math.abs(fling) > 50) e.preventDefault(); }, true);
    const tick = now => {
      if (!wrap.isConnected) return; const dt = Math.min(0.05, (now - last) / 1000); last = now;
      speed += (target - speed) * Math.min(1, dt * 2.5);
      if (!dragging) { fling *= Math.pow(0.08, dt); if (Math.abs(fling) < 2) fling = 0; if (!reduce()) x += BASE * speed * dt; x += fling * dt; }
      if (half > 0) x = ((x % half) + half) % half;
      track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  /* Section scroll parallax ---------------------------------------------------
     Ported from the Nov design-system bundle. Two correctness fixes vs the prior port: (a) only the top corners
     get the animated radius (prior version wrote the `border-radius` shorthand and clobbered any intrinsic
     `.section--rounded-bottom`), and each section's initial top radius (r0) is captured so a section with intrinsic
     top radius holds square once it settles; (b) the colour-above walker stops at a transparent `.section` /
     `<section>` tag instead of reaching past it to the band two steps up (prior bug: a white band under the dark
     hero painted the next band's slide-in gap dark). Motion curve, damping and translate/scale ranges are unchanged.

     Scope: Ponyo-specific. The auto-tag selector targets sections inside rebrand-page block wrappers only. On
     every other page the selector finds no matches, `secs` is empty, and the function returns before attaching
     any scroll listener — so this is free to run site-wide and only "turns on" where rebrand blocks are present. */
  DS.sectionScroll = function () {
    if (reduce() || DS.__secScroll) return;
    const cur = new Map(); let raf = 0;
    const RADIUS = 48; // matches .section--rounded-top
    const transparent = c => !c || c === 'transparent' || /^rgba\(.*,\s*0\)$/.test(c);
    // Auto-tag top-level sections inside rebrand-page block wrappers if no hand-placed [data-sec] exists. The
    // selector is Ponyo-specific: bundle's `body > section.section` finds nothing here because sections live
    // inside `.wp-block-rebrand-{page}` wrappers under `.site-main > article`. `[class*="wp-block-rebrand-"] > ...`
    // matches exactly the sections that should scroll and nothing else on the site.
    if (!$('[data-sec]')) {
      const bands = $$('[class*="wp-block-rebrand-"] > section.section, [class*="wp-block-rebrand-"] > section[data-square-on-scroll]');
      bands.forEach((s, i) => {
        if (i === 0 || s.hasAttribute('data-no-sec') || s.classList.contains('section--hero')) return;
        const prev = s.previousElementSibling;
        if (prev && (prev.hasAttribute('data-square-on-scroll') || prev.classList.contains('section--rounded-bottom') || prev.classList.contains('section--hero'))) return;
        s.setAttribute('data-sec', '');
      });
    }
    const secs = $$('[data-sec]').map(s => {
      let wrap = s.parentElement;
      if (!wrap || !wrap.hasAttribute('data-sec-wrap')) { wrap = document.createElement('div'); wrap.setAttribute('data-sec-wrap', ''); s.parentNode.insertBefore(wrap, s); wrap.appendChild(s); }
      if (transparent(getComputedStyle(s).backgroundColor)) s.style.background = 'var(--color-bg)';
      return { s, wrap, r0: parseFloat(getComputedStyle(s).borderTopLeftRadius) || 0 };
    });
    if (!secs.length) return;  // no rebrand sections on the page: do not attach scroll listeners
    DS.__secScroll = true;
    const above = wrap => {
      let el = wrap.previousElementSibling;
      // A transparent wrapper can nominate the element that carries its colour with [data-sec-color].
      while (el) {
        // Fixed chrome (the site nav) is not "above" anything in the flow; its bar colour must not leak into a band's reveal.
        if (el.hasAttribute('data-site-nav') || /fixed|sticky/.test(getComputedStyle(el).position)) { el = el.previousElementSibling; continue; }
        const inner = el.hasAttribute('data-sec-wrap') ? el.firstElementChild : (el.querySelector('[data-sec-color]') || el); const c = getComputedStyle(inner).backgroundColor; if (!transparent(c)) return c;
        // A plain band with no background of its own shows the page colour: stop there rather than reaching past it to an
        // earlier band (a white band under the dark hero was painting the next band's slide-in gap dark).
        if (inner.classList.contains('section') || (inner.tagName === 'SECTION')) break;
        el = el.previousElementSibling;
      }
      return getComputedStyle(document.body).backgroundColor;
    };
    // Per frame: read every section's position first, then write, so layout is forced once per frame rather than once
    // per section (the read/write interleaving was the stutter); the colour above a band is looked up once and cached;
    // a band that has settled is left alone until it is reset by a resize.
    const tick = () => {
      raf = 0; const vh = innerHeight; let moving = false;
      const tops = secs.map(({ s }) => s.getBoundingClientRect().top - (parseFloat(s.style.getPropertyValue('--ty')) || 0));
      secs.forEach((e, i) => {
        const { s, wrap } = e, top = tops[i];
        const t = Math.max(0, Math.min(1, (vh - top) / (vh * 0.55))), target = 1 - Math.pow(1 - t, 3);
        let c = cur.has(s) ? cur.get(s) : target; c += (target - c) * 0.14; if (Math.abs(target - c) < 0.001) c = target; else moving = true; cur.set(s, c);
        const settled = c >= 1;
        if (settled && e.settled) return;  // nothing to change
        e.settled = settled;
        const ty = (1 - c) * 120; s.style.setProperty('--ty', ty);
        s.style.transform = settled ? 'none' : 'translateY(' + ty.toFixed(1) + 'px)';
        // The scale-in lives on the band's contents, not the band: the background stays full width (no gaps down the
        // sides showing the wrapper) while the content settles from 96% to 100% with the corners.
        const sc = settled ? '' : 'scale(' + (0.96 + 0.04 * c).toFixed(4) + ')';
        for (const ch of s.children) { ch.style.transform = sc; ch.style.transformOrigin = sc ? '50% 0' : ''; }
        s.style.opacity = '';  // no fade: a translucent band would show its wrapper's colour through it (a dark band over a light one read as a grey step before the footer)
        // Rounded on the way in, square once it has arrived. overflow: clip (not hidden) keeps
        // position: sticky working inside the section while the corners are rounded.
        const r = Math.round((1 - c) * RADIUS);
        // Top corners only, so a band's own rounded bottom (.section--rounded-bottom) is left alone while it arrives.
        // A band with rounded top corners of its own (.section--rounded-top) squares off too, and is held square once it settles.
        s.style.borderTopLeftRadius = s.style.borderTopRightRadius = settled ? (e.r0 ? '0px' : '') : r + 'px';
        s.style.overflow = settled ? '' : 'clip';
        // A band that keeps its rounded top at rest (.section--rounded-top) keeps the colour above painted behind it too,
        // otherwise its corners would show the page colour once the reveal has finished.
        if (!e.above) e.above = above(wrap);
        wrap.style.background = settled ? '' : e.above;
      });
      if (moving) raf = requestAnimationFrame(tick);
    };
    const req = () => { if (!raf) raf = requestAnimationFrame(tick); };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', () => { secs.forEach(e => { e.above = null; e.settled = false; }); req(); }); req();
  };

  /* Feature scroll: sticky copy + card stack ------------------------------------ */
  DS.featureScroll = function () {
    $$('[data-feature-scroll]').forEach(root => {
      if (root.__init) return; root.__init = true;
      const items = $$('[data-fs-item]', root), cards = $$('[data-fs-card]', root);
      if (!items.length || !cards.length) return;
      let active = -1;
      const set = i => {
        if (i === active) return; active = i;
        items.forEach((it, k) => { k === i ? it.setAttribute('data-active', '') : it.removeAttribute('data-active'); it.setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
        cards.forEach((c, k) => { k === i ? c.setAttribute('data-active', '') : c.removeAttribute('data-active'); });
      };
      // Cards in one row (MD/SM) share a vertical centre, so scroll position cannot pick one: the list items do.
      const inRow = () => cards.length > 1 && Math.abs(cards[0].getBoundingClientRect().left - cards[1].getBoundingClientRect().left) > 4;  // side by side (stacked sticky cards share a top, so compare lefts)
      // LG+ (the copy is sticky): the cards are a column beside it, card k sitting k card-heights (plus gaps) down.
      // The copy's sticky top is the line a card should rest on. Progress for item k runs from card k reaching the
      // line to card k+1 reaching it; the active item flips halfway. Below LG the centre-of-viewport rule applies.
      const col = cards[0].parentElement, copy = $('.feature-scroll__copy', root);
      const stuck = () => !!copy && getComputedStyle(copy).position === 'sticky';
      const geom = () => { const h = cards[0].getBoundingClientRect().height, step = h + (parseFloat(getComputedStyle(col).rowGap || getComputedStyle(col).gap) || 0); const line = parseFloat(getComputedStyle(copy).top) || 0; return { top: col.getBoundingClientRect().top, step, line, h }; };
      const naturalTop = (k, g) => g.top + k * g.step;
      const upd = () => {
        if (inRow()) { if (active < 0) set(0); items.forEach(it => it.style.setProperty('--p', 1)); return; }
        if (stuck()) {
          const g = geom(); let best = 0;
          cards.forEach((c, k) => {
            const p = Math.max(0, Math.min(1, (g.line - naturalTop(k, g)) / Math.max(1, g.step)));
            if (items[k]) items[k].style.setProperty('--p', p.toFixed(3));
            if (g.line - naturalTop(k, g) >= -g.step * 0.5) best = k;   // card k counts as current once it is half-way to its place
          });
          set(best); return;
        }
        const mid = innerHeight * 0.5; let best = 0, bd = Infinity;
        cards.forEach((c, k) => {
          const r = c.getBoundingClientRect(), dist = Math.abs(r.top + r.height / 2 - mid);
          if (dist < bd) { bd = dist; best = k; }
          // Progress: 0 as the card's top reaches the centre line, 1 as its bottom passes it.
          const p = Math.max(0, Math.min(1, (mid - r.top) / Math.max(1, r.height)));
          if (items[k]) items[k].style.setProperty('--p', p.toFixed(3));
        });
        set(best);
      };
      // Snap: when scrolling settles inside the stacked range, ease the page to the nearest card's exact place, so a card
      // never rests part-way. Only within half a step of the first and last card; beyond that the page is free.
      let snapT = 0, snapping = false, ride = 0;
      // Frame-driven glide: one eased curve from the current position to the card's place. It can start while the
      // page is still coasting, so it is a cubic Hermite that begins at the scroll speed the page already has
      // (v0, px/ms) and arrives at rest: no stop-and-restart. Duration scales with distance. A deliberate wheel push,
      // a touch or a key hands control back; the small wheel deltas of trackpad inertia do not.
      const glide = (target, v0) => {
        cancelAnimationFrame(ride);
        const start = scrollY, dist = target - start;
        if (Math.abs(dist) < 1) { snapping = false; return; }
        if (reduce()) { scrollTo({ top: target, behavior: 'instant' }); snapping = false; return; }
        const T = Math.min(720, Math.max(380, Math.abs(dist) * 1.1)), t0 = performance.now();
        const vT = Math.max(0, Math.min((v0 || 0) * T * Math.sign(dist), Math.abs(dist) * 1.2)) * Math.sign(dist);  // only carry speed that points at the target
        const pos = k => { const k2 = k * k, k3 = k2 * k; return start + dist * (-2 * k3 + 3 * k2) + vT * (k3 - 2 * k2 + k); };
        snapping = true;
        const stop = e => { if (e && e.type === 'wheel' && Math.abs(e.deltaY) < 24) return; cancelAnimationFrame(ride); snapping = false; off(); };
        const off = () => ['wheel', 'touchstart', 'keydown'].forEach(ev => removeEventListener(ev, stop));
        ['wheel', 'touchstart', 'keydown'].forEach(ev => addEventListener(ev, stop, { passive: true }));
        const step = now => {
          const k = Math.min(1, (now - t0) / T);
          scrollTo({ top: Math.round(pos(k)), behavior: 'instant' });  // 'instant' beats the page's scroll-behavior: smooth
          if (k < 1) ride = requestAnimationFrame(step); else { off(); setTimeout(() => { snapping = false; }, 60); }
        };
        ride = requestAnimationFrame(step);
      };
      const snapTarget = () => {
        if (!stuck() || inRow()) return null;
        const g = geom(), rel = (g.line - g.top) / Math.max(1, g.step);
        if (rel < -0.5 || rel > cards.length - 1 + 0.5) return null;
        const k = Math.max(0, Math.min(cards.length - 1, Math.round(rel)));
        return Math.round(scrollY + naturalTop(k, g) - g.line);
      };
      const snap = v0 => { const target = snapTarget(); if (target === null || Math.abs(target - scrollY) < 2) return; glide(target, v0 || 0); };
      // Trigger: as soon as a coasting scroll has slowed (three falling velocity samples under 0.5px/ms after a real
      // move), take over; otherwise the browser's scrollend, or a short quiet period where scrollend does not exist.
      // The automatic snap is opt-in (data-fs-snap on the root): taking over the page's scroll as it slows read as a
      // stutter rather than help, so by default only clicking a list item glides to its card.
      const snapOn = root.hasAttribute('data-fs-snap');
      const hasEnd = 'onscrollend' in window;
      let lastY = scrollY, lastT = performance.now(), vs = [];
      const onScroll = () => {
        upd();
        if (!snapOn) return;
        const now = performance.now(), dt = Math.max(1, now - lastT), v = (scrollY - lastY) / dt; lastY = scrollY; lastT = now;
        if (snapping) return;
        vs.push(v); if (vs.length > 3) vs.shift();
        const a = vs.map(Math.abs);
        if (a.length === 3 && a[2] < 0.5 && a[2] < a[1] && a[1] < a[0] && a[0] > 0.2) { vs = []; snap(v); return; }
        if (!hasEnd) { clearTimeout(snapT); snapT = setTimeout(() => snap(0), 60); }
      };
      addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', upd); upd();
      if (snapOn && hasEnd) addEventListener('scrollend', () => { vs = []; if (!snapping) snap(0); });
      items.forEach((it, k) => {
        const go = () => { const c = cards[k]; if (inRow()) { set(k); return; } if (stuck()) { const g = geom(); clearTimeout(snapT); glide(Math.round(scrollY + naturalTop(k, g) - g.line), 0); return; } if (c) c.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'center' }); };
        it.addEventListener('click', go);
        it.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      });
    });
  };

  /* Misc --------------------------------------------------------------------- */
  DS.hrefs = function () {
    document.addEventListener('click', e => {
      const el = e.target.closest && e.target.closest('[data-href]'); if (!el || e.target.closest('a,button')) return;
      const h = el.getAttribute('data-href'); if (!h) return;
      // CodeQL security alert fix: js/xss-through-dom.
      if (h.startsWith('#')) {
        let t; try { t = $(h); } catch (_) { return; }
        t && t.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth' });
        return;
      }
      let dest = null;
      try {
        const u = new URL(h, location.href);
        if (u.protocol === 'http:' || u.protocol === 'https:') dest = u;
      } catch (_) {}
      if (!dest) return;
      if (el.hasAttribute('data-new-tab')) window.open(dest.href, '_blank', 'noopener,noreferrer'); else location.href = dest.href;
    });
  };

  /* Grid overlay: Shift+G (or ?grid in the URL) shows the layout grid's columns over the page.
     The columns, gutter and margin come from the active --grid-* variables, so it follows the breakpoint. */
  /* Compare table: one rounded blue pill behind the .is-docker column, sized from the header cell and the table. */
  DS.compare = function () {
    const tables = [...document.querySelectorAll('.compare')]; if (!tables.length) return;
    const place = t => {
      const wrap = t.closest('.compare-scroll') || t.parentElement;
      const head = t.querySelector('thead .is-docker') || t.querySelector('tbody .is-docker');
      let pill = wrap.querySelector(':scope > .compare__pill');
      if (!head) { if (pill) pill.remove(); return; }
      if (!pill) { pill = document.createElement('i'); pill.className = 'compare__pill'; pill.setAttribute('aria-hidden', 'true'); wrap.insertBefore(pill, t); }
      if (getComputedStyle(wrap).position === 'static') wrap.style.position = 'relative';
      const wr = wrap.getBoundingClientRect(), hr = head.getBoundingClientRect(), tr = t.getBoundingClientRect();
      pill.style.left = (hr.left - wr.left + wrap.scrollLeft) + 'px'; pill.style.width = hr.width + 'px';
      pill.style.top = (tr.top - wr.top) + 'px'; pill.style.height = tr.height + 'px';
    };
    const all = () => tables.forEach(place);
    all(); addEventListener('resize', all); if (document.fonts) document.fonts.ready.then(all);
    if (window.ResizeObserver) { const ro = new ResizeObserver(all); tables.forEach(t => ro.observe(t)); }
  };

  DS.gridOverlay = function () {
    if (document.querySelector('.grid-overlay')) return;
    const el = document.createElement('div'); el.className = 'grid-overlay'; el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="grid-overlay__inner">' + '<i></i>'.repeat(12) + '</div>';
    document.body.appendChild(el);
    const de = document.documentElement, toggle = on => on ? de.setAttribute('data-grid-overlay', '') : de.removeAttribute('data-grid-overlay');
    if (/[?&]grid\b/.test(location.search)) toggle(true);
    window.addEventListener('keydown', e => {
      const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
      if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'g') toggle(!de.hasAttribute('data-grid-overlay'));
    });
  };

  /* Era cards --------------------------------------------------------------
     Home > Era of Trust. The three illustrations as live components (markup in pages/home.html; CSS under "Era cards").
     Isolation: the three sandboxes take turns at the front (not interactive: it is an illustration).
     Speed: the line draws in on view; move the pointer across the plot and the marker rides the line, the tooltip
     following with the value. Policy: a new decision slides into the console every few seconds; hover pauses it. */
  DS.eraCards = function () {
    const cards = $$('.era'); if (!cards.length) return;
    const io = new IntersectionObserver(es => es.forEach(e => { e.target.classList.toggle('in', e.isIntersecting); e.target.__visible = e.isIntersecting; }), { threshold: 0.25 });
    cards.forEach(c => io.observe(c));

    // Isolation
    const NOISE = 'docker buildx build --provenance=true --sbom=true --pull --no-cache -t app:latest . && docker scout quickview app:latest && docker scout cves app:latest --only-severity critical,high && cosign verify app:latest && docker run --rm --read-only --security-opt no-new-privileges --cap-drop ALL app:latest && runtime.status="contained" image.signature="valid" sbom.format="spdx" scan.critical="0" scan.high="0" policy.status="passed" provenance="verified" identity="svc:agent@v1" ';
    $$('[data-era-noise]').forEach(pre => { let t = ''; while (t.length < 2600) t += NOISE; pre.textContent = t; });
    $$('[data-era-stack]').forEach(stack => {
      const wins = $$('.era-sbx__win', stack); if (!wins.length) return;
      const front = w => { const order = [w].concat(wins.filter(x => x !== w).sort((a, b) => +a.style.getPropertyValue('--i') - +b.style.getPropertyValue('--i'))); order.forEach((x, i) => { x.style.setProperty('--i', i); x.classList.toggle('is-front', i === 0); }); };
      const card = stack.closest('.era');
      setInterval(() => { if (!card.__visible || reduce()) return; const cur = wins.find(w => w.classList.contains('is-front')); const next = wins[(wins.indexOf(cur) + 1) % wins.length]; front(next); }, 4800);
    });

    // Speed
    $$('[data-era-chart]').forEach(chart => {
      const plot = $('[data-era-plot]', chart), line = $('[data-era-line]', chart), dot = $('[data-era-dot]', chart), tip = $('[data-era-tip]', chart), val = $('[data-era-value]', chart);
      if (!plot || !line || !dot || !tip) return;
      const min = +chart.dataset.min || 0, max = +chart.dataset.max || 100;
      const L = line.getTotalLength(); line.style.setProperty('--L', L); line.style.strokeDasharray = L;
      const N = 240, pts = Array.from({ length: N + 1 }, (_, i) => line.getPointAtLength(L * i / N));
      const home = { x: +dot.getAttribute('cx'), y: +dot.getAttribute('cy') };
      const place = (x, y) => {
        dot.setAttribute('cx', x); dot.setAttribute('cy', y);
        tip.style.setProperty('--x', (x / 600 * 100).toFixed(2) + '%'); tip.style.setProperty('--y', (y / 440 * 100).toFixed(2) + '%');
        if (val) val.textContent = Math.round(min + (1 - y / 440) * (max - min));
      };
      const at = fx => { const x = Math.max(0, Math.min(600, fx * 600)); let best = pts[0]; for (const p of pts) if (Math.abs(p.x - x) < Math.abs(best.x - x)) best = p; return best; };
      let back = 0;
      const move = e => { const r = plot.getBoundingClientRect(); const p = at((e.clientX - r.left) / r.width); place(p.x, p.y); clearTimeout(back); };
      plot.addEventListener('pointermove', move); plot.addEventListener('pointerdown', move);
      plot.addEventListener('pointerleave', () => { back = setTimeout(() => place(home.x, home.y), 1400); });
      place(home.x, home.y);
    });

    // Policy
    const EVENTS = [
      ['allow', 'Allow', 'policy corp/safe.rego · 14 / 14', 'pass'], ['sign', 'Sign', 'image sha256:9af2…b314 · cosign', 'verified'],
      ['scope', 'Scope', 'identity svc:billing-bot@v1.4 ·', 'least priv'], ['attest', 'Attest', 'runtime microVM · SEV-SNP · TEE', ''],
      ['allow', 'Allow', 'network egress · registry.internal', 'allowlisted'], ['scope', 'Scope', 'tool github:read_repo · scoped', 'read only'],
      ['sign', 'Sign', 'sbom spdx 2.3 · 212 packages', 'attached'], ['attest', 'Attest', 'kernel 6.8 · own kernel · no host share', '']
    ];
    $$('[data-era-log]').forEach(log => {
      const card = log.closest('.era'); let n = EVENTS.length % 8, hover = false; let t = 14 * 3600 + 2 * 60 + 36.22;
      log.addEventListener('mouseenter', () => { hover = true; }); log.addEventListener('mouseleave', () => { hover = false; });
      const stamp = s => { const h = Math.floor(s / 3600), m = Math.floor(s % 3600 / 60), sec = s % 60; return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${sec.toFixed(2).padStart(5, '0')}`; };
      setInterval(() => {
        if (hover || !card.__visible || reduce()) return;
        const [k, label, text, sub] = EVENTS[n++ % EVENTS.length]; t += 0.04 + Math.random() * 0.09;
        const row = document.createElement('div'); row.className = 'era-log__row';
        row.innerHTML = `<span class="era-log__time">${stamp(t)}</span><span class="era-log__badge era-log__badge--${k}">${label}</span><span class="era-log__text">${text}${sub ? `<span class="era-log__sub">${sub}</span>` : ''}</span>`;
        const first = log.firstElementChild; if (first) { first.classList.add('is-leaving'); setTimeout(() => first.remove(), 380); }
        log.appendChild(row);
      }, 3200);
    });
  };

  /* Machine view -------------------------------------------------------------
     Every page can be read two ways. Human is the designed page. Machine is the same content
     serialised to Markdown and shown in a plain mono column, the way an agent or an LLM would
     read it, with a one-click copy of the whole page as Markdown.

     DS.machine mounts the Human / Machine pill (fixed, bottom centre) on every page. State lives
     on <html data-view="machine">, in ?view=machine on the URL and in localStorage('dh-view');
     Shift+M toggles. Authoring hooks: data-machine-skip omits an element and its children;
     data-machine="text" replaces an element (a canvas, a shader, an illustration) with a line of
     text; a .visually-hidden span is the normal way to give a decorative element words. */
  DS.machine = (function () {
    const SKIP = 'script,style,template,svg,canvas,video,iframe,noscript,[data-site-nav],[data-site-footer],.view-toggle,.machine-view,.grid-overlay,[data-machine-skip],[aria-hidden="true"],[hidden]';
    const BLOCK = /^(P|DIV|SECTION|ARTICLE|HEADER|FOOTER|MAIN|NAV|ASIDE|UL|OL|LI|TABLE|TR|FIGURE|FIGCAPTION|BLOCKQUOTE|PRE|DETAILS|SUMMARY|DL|DT|DD|FORM|FIELDSET|LABEL|H[1-6])$/;
    const abs = h => { try { return new URL(h, location.href).href; } catch (e) { return h; } };
    const clean = s => s.replace(/\s+/g, ' ').trim();

    // Inline text of a node with links as [label](url) and code in backticks.
    function inline(node) {
      if (node.nodeType === 3) return node.nodeValue;
      if (node.nodeType !== 1 || node.matches(SKIP)) return '';
      if (node.hasAttribute('data-machine')) return node.getAttribute('data-machine');
      const tag = node.tagName;
      if (tag === 'BR') return '\n';
      if (tag === 'IMG') return node.alt && !node.closest('a, button') ? `![${clean(node.alt)}]` : '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return node.placeholder ? `[${clean(node.placeholder)}]` : '';
      // Adjacent element children get a space between them (sibling spans in a chip or a row), text nodes keep their own spacing.
      const inner = [...node.childNodes].map((c, i, a) => (i && c.nodeType === 1 && a[i - 1].nodeType === 1 ? ' ' : '') + inline(c)).join('');
      if (tag === 'A' && node.getAttribute('href') && !/^#$/.test(node.getAttribute('href'))) { const t = clean(inner) || clean(node.getAttribute('aria-label') || ''), h = node.getAttribute('href'); return t ? `[${t}](${h.startsWith('#') ? h : abs(h)})` : ''; }
      if (tag === 'CODE' && !node.closest('pre')) return '`' + clean(inner) + '`';
      if (tag === 'KBD') return '';
      return inner;
    }

    // Walk the page into Markdown blocks. Each block: { kind, text, level?, cta? }.
    function blocks(root) {
      const out = [];
      const push = (kind, text, extra) => { text = kind === 'code' ? text.replace(/^\n+|\n+$/g, '') : clean(text); if (!text) return; if (out.length && out[out.length - 1].text === text) return; out.push(Object.assign({ kind, text }, extra)); };
      const walk = (node, ctx) => {
        if (node.nodeType === 3) { if (clean(node.nodeValue)) push('p', node.nodeValue); return; }
        if (node.nodeType !== 1 || node.matches(SKIP)) return;
        if (node.hasAttribute('data-machine')) { push('p', node.getAttribute('data-machine')); return; }
        const tag = node.tagName;
        if (/^H[1-6]$/.test(tag)) return push('h', inline(node), { level: +tag[1] });
        if (tag === 'PRE') return push('code', node.textContent);
        if (tag === 'TABLE') {
          // CodeQL security alert fix: js/incomplete-sanitization.
          const rows = [...node.querySelectorAll('tr')].filter(r => !r.matches(SKIP)).map(r => [...r.children].map(c => clean(inline(c)).replace(/\\/g, '\\\\').replace(/\|/g, '\\|')));
          if (!rows.length) return;
          const w = Math.max(...rows.map(r => r.length));
          const line = r => '| ' + Array.from({ length: w }, (_, i) => r[i] || '').join(' | ') + ' |';
          return push('code', [line(rows[0]), '| ' + Array(w).fill('---').join(' | ') + ' |'].concat(rows.slice(1).map(line)).join('\n'), { table: true });
        }
        if (tag === 'LI') return push('li', inline(node), { depth: ctx.depth || 0 });
        if (tag === 'BLOCKQUOTE') return push('quote', inline(node));
        if (node.classList.contains('btn')) return push('cta', inline(node));
        if (tag === 'BUTTON') { const t = clean(inline(node)); return t && t.length < 60 ? push('cta', t) : undefined; }
        // Anything without block-level children is a paragraph of inline text.
        if (![...node.querySelectorAll('*')].some(c => BLOCK.test(c.tagName) || c.tagName === 'BUTTON' || c.classList.contains('btn'))) return push('p', inline(node));
        [...node.childNodes].forEach(c => walk(c, { depth: (ctx.depth || 0) + (tag === 'UL' || tag === 'OL' ? 1 : 0) }));
      };
      [...root.childNodes].forEach(c => walk(c, { depth: 0 }));
      return out;
    }

    function toMarkdown(bl) {
      const title = document.title;
      const lines = [`# ${title}`, `Source: ${location.href.replace(/[?&]view=machine/, '').replace(/\?$/, '')}`, `Rendered as Markdown for agents. The same content as the designed page, in reading order.`, ''];
      let prev = null;
      bl.forEach(b => {
        if (b.kind === 'h') { lines.push('', '#'.repeat(Math.min(6, b.level)) + ' ' + b.text, ''); }
        else if (b.kind === 'li') { if (prev && prev.kind !== 'li') lines.push(''); lines.push('  '.repeat(Math.max(0, b.depth - 1)) + '- ' + b.text); }
        else if (b.kind === 'code') lines.push('', b.table ? b.text : '```\n' + b.text + '\n```', '');
        else if (b.kind === 'quote') lines.push('', '> ' + b.text, '');
        else if (b.kind === 'cta') lines.push('', '**' + b.text + '**', '');
        else lines.push('', b.text);
        prev = b;
      });
      return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
    }

    const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    // Markdown-ish line → HTML with live links: [label](url) becomes <a>, `code` becomes <code>.
    const rich = s => esc(s).replace(/\[([^\]]+)\]\((https?:[^)\s]+|mailto:[^)\s]+|[^)\s]+)\)/g, (m, t, u) => `<a href="${u}">[${t}]<span class="machine__url">(${u})</span></a>`).replace(/`([^`]+)`/g, '<code>$1</code>');

    function render(bl, md) {
      let view = $('.machine-view');
      if (!view) { view = document.createElement('div'); view.className = 'machine-view theme-dark'; view.setAttribute('data-nav-ignore', ''); document.body.appendChild(view); }
      const body = bl.map(b => {
        if (b.kind === 'h') return `<div class="machine__h machine__h--${Math.min(3, b.level)}">${'#'.repeat(b.level)} ${rich(b.text)}</div>`;
        if (b.kind === 'li') return `<div class="machine__li" style="--d:${Math.max(0, b.depth - 1)}">- ${rich(b.text)}</div>`;
        if (b.kind === 'code') return `<pre class="machine__code">${b.table ? esc(b.text) : esc(b.text)}</pre>`;
        if (b.kind === 'quote') return `<div class="machine__p machine__quote">&gt; ${rich(b.text)}</div>`;
        if (b.kind === 'cta') return `<div class="machine__cta">${rich(b.text)}</div>`;
        return `<div class="machine__p">${rich(b.text)}</div>`;
      }).join('');
      view.innerHTML = `
        <div class="machine__col">
          <div class="machine__head">
            <div class="machine__meta"><span class="machine__title">${esc(document.title)}</span><span class="machine__src">${esc(location.href.replace(/[?&]view=machine/, '').replace(/\?$/, ''))}</span><span class="machine__note">Rendered as Markdown for agents. The same content as the designed page, in reading order.</span></div>
            <button class="btn btn--outline btn--sm machine__copy" type="button" data-machine-copy>Copy as Markdown</button>
          </div>
          <div class="machine__body">${body}</div>
        </div>`;
      view.querySelector('[data-machine-copy]').addEventListener('click', e => {
        const b = e.currentTarget; const done = () => { b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy as Markdown'; }, 1600); };
        if (navigator.clipboard) navigator.clipboard.writeText(md).then(done, done); else { const ta = document.createElement('textarea'); ta.value = md; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (err) {} ta.remove(); done(); }
      });
      return view;
    }

    // Typewriter entrance: the Markdown types itself out, slowly at first and accelerating (about 1 to 14 characters a frame), until the first
    // screen is full; everything below appears at once. Scrolling, a key or a click finishes it instantly.
    function typeIn(view) {
      if (reduce()) return;
      const body = $('.machine__body', view); if (!body) return;
      const blocksEls = [...body.children];
      const nodes = [];
      blocksEls.forEach(b => { const tw = document.createTreeWalker(b, NodeFilter.SHOW_TEXT); let n; while ((n = tw.nextNode())) if (n.nodeValue.trim()) nodes.push({ n, full: n.nodeValue, block: b }); });
      if (!nodes.length) return;
      nodes.forEach(o => { o.n.nodeValue = ''; });
      blocksEls.forEach(b => b.classList.add('is-untyped'));
      const cursor = document.createElement('i'); cursor.className = 'machine__cursor'; cursor.setAttribute('aria-hidden', 'true');
      let i = 0, pos = 0, speed = 0.8, raf = 0, done = false;
      const limitY = innerHeight * 1.15;
      const finish = () => {
        if (done) return; done = true; cancelAnimationFrame(raf);
        nodes.forEach(o => { o.n.nodeValue = o.full; }); blocksEls.forEach(b => b.classList.remove('is-untyped')); cursor.remove();
        ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(ev => window.removeEventListener(ev, finish));
      };
      ['wheel', 'touchmove', 'keydown', 'pointerdown'].forEach(ev => window.addEventListener(ev, finish, { passive: true }));
      const frame = () => {
        let budget = Math.max(1, Math.round(speed)); speed = Math.min(speed + 0.12, 14);
        while (budget > 0 && i < nodes.length) {
          const o = nodes[i]; o.block.classList.remove('is-untyped');
          const take = Math.min(budget, o.full.length - pos); pos += take; budget -= take;
          o.n.nodeValue = o.full.slice(0, pos);
          if (o.n.parentNode) o.n.parentNode.insertBefore(cursor, o.n.nextSibling);
          if (pos >= o.full.length) { i++; pos = 0; }
        }
        if (i >= nodes.length) return finish();
        if (nodes[i].block.getBoundingClientRect().top > limitY) return finish();
        raf = requestAnimationFrame(frame);
      };
      raf = requestAnimationFrame(frame);
    }

    const de = document.documentElement;
    // The pill's sliding highlight: sized and positioned from the checked option, so it glides when the choice changes.
    function place() {
      const el = $('.view-toggle'); if (!el) return;
      const on = $('[data-view-toggle][aria-checked="true"]', el), thumb = $('.view-toggle__thumb', el); if (!on || !thumb) return;
      thumb.style.setProperty('--x', on.offsetLeft + 'px'); thumb.style.setProperty('--w', on.offsetWidth + 'px');
    }
    const api = {
      get() { return de.getAttribute('data-view') === 'machine' ? 'machine' : 'human'; },
      markdown() { return toMarkdown(blocks(document.body)); },
      set(view, opts) {
        opts = opts || {};
        const machine = view === 'machine';
        if (machine === (api.get() === 'machine') && !opts.force) { place(); return; }
        $$('[data-view-toggle]').forEach(b => { const on = b.getAttribute('data-view-toggle') === (machine ? 'machine' : 'human'); b.setAttribute('aria-checked', on ? 'true' : 'false'); });
        place();
        const swap = () => {
          if (machine) { const bl = blocks(document.body); render(bl, toMarkdown(bl)); }
          if (machine) de.setAttribute('data-view', 'machine'); else de.removeAttribute('data-view');
          if (opts.persist !== false) { try { localStorage.setItem('dh-view', machine ? 'machine' : 'human'); } catch (e) {} }
          if (opts.url !== false) { const u = new URL(location.href); if (machine) u.searchParams.set('view', 'machine'); else u.searchParams.delete('view'); history.replaceState(history.state, '', u); }
          if (machine) scrollTo(0, 0);
          document.dispatchEvent(new CustomEvent('ds:view', { detail: { view: machine ? 'machine' : 'human' } }));
        };
        if (reduce() || opts.instant) { swap(); return; }
        // Crossfade through a veil in the page colour: fade the current view out, swap underneath, fade the new one in.
        let veil = $('.view-veil');
        if (!veil) { veil = document.createElement('div'); veil.className = 'view-veil'; veil.setAttribute('aria-hidden', 'true'); document.body.appendChild(veil); }
        veil.style.background = machine ? 'var(--palette-ether)' : (getComputedStyle(document.body).getPropertyValue('--color-bg').trim() || 'var(--palette-zero)');  // the page's own token, not the machine-mode body colour
        veil.classList.add('is-on');
        setTimeout(() => {
          swap();
          const mv = $('.machine-view'); if (mv) { mv.classList.remove('is-entering'); void mv.offsetWidth; mv.classList.add('is-entering'); if (machine) typeIn(mv); }
          requestAnimationFrame(() => requestAnimationFrame(() => veil.classList.remove('is-on')));
        }, 240);
      },
      toggle() { api.set(api.get() === 'machine' ? 'human' : 'machine'); },
      init() {
        if ($('.view-toggle')) return;
        const el = document.createElement('div'); el.className = 'view-toggle theme-dark'; el.setAttribute('data-nav-ignore', '');
        el.innerHTML = `<div class="view-toggle__group" role="radiogroup" aria-label="Page view"><i class="view-toggle__thumb" aria-hidden="true"></i>
            <button class="view-toggle__opt" type="button" role="radio" data-view-toggle="human" aria-checked="true"><i class="view-toggle__dot" aria-hidden="true"></i>Human</button>
            <button class="view-toggle__opt" type="button" role="radio" data-view-toggle="machine" aria-checked="false"><i class="view-toggle__dot" aria-hidden="true"></i>Machine</button>
          </div><span class="view-toggle__kbd" aria-hidden="true"><span class="kbd">⇧M</span></span>`;
        // Docked in the footer's legal row, beside the privacy notice. Machine view hides the footer, so there the toggle
        // floats fixed at the bottom of the screen instead (the way back to Human). The footer is rendered by chrome.js on
        // DOMContentLoaded, after DS.init, so docking retries on ds:chrome-ready.
        api.dock = () => {
          const legal = $('.footer__legal'), machine = api.get() === 'machine';
          if (legal && !machine) {
            let end = $('.footer__legal-end', legal);
            if (!end) { end = document.createElement('div'); end.className = 'footer__legal-end'; const notice = $('.footer__notice', legal); legal.appendChild(end); if (notice) end.appendChild(notice); }
            if (el.parentNode !== end) end.insertBefore(el, end.firstChild);
            el.classList.add('view-toggle--docked');
          } else {
            if (el.parentNode !== document.body) document.body.appendChild(el);
            el.classList.remove('view-toggle--docked');
          }
          place();
        };
        document.body.appendChild(el); api.dock();
        document.addEventListener('ds:chrome-ready', api.dock); document.addEventListener('ds:view', api.dock);
        el.addEventListener('click', e => { const b = e.target.closest('[data-view-toggle]'); if (b) api.set(b.getAttribute('data-view-toggle')); });
        window.addEventListener('keydown', e => {
          const t = e.target; if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
          if (e.shiftKey && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === 'm') { e.preventDefault(); api.toggle(); }
        });
        let want = null; try { want = localStorage.getItem('dh-view'); } catch (e) {}
        if (/[?&]view=machine\b/.test(location.search)) want = 'machine';
        if (want === 'machine') api.set('machine', { persist: false, instant: true });
        place(); window.addEventListener('resize', place); if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
      }
    };
    return api;
  })();

  /* Globe ---------------------------------------------------------------------
     Home > proof, the 27M cell. A cobe dot globe (js/cobe.js, loaded on demand) tinted from the live tokens so it
     follows light/dark: land dots in blue-400, markers in Flux green, the glow in the cell's surface colour so the
     sphere fades into the card. It turns slowly, only while on screen; drag it to spin or tilt it any way you like; the
     badges over it are pinned to places and count up like a live analytics panel. Markup: .globe[data-globe] > canvas.globe__canvas + .globe__badge[data-cobe-badge]. */
  DS.globe = function () {
    const roots = $$('[data-cobe]'); if (!roots.length) return;
    const run = () => roots.forEach(root => {
      if (root.__globe) return;
      const canvas = $('canvas', root); if (!canvas || !window.createGlobe) return;
      const rgb = v => { const m = /^#([0-9a-f]{6})$/i.exec(v.trim()); if (!m) return null; const n = parseInt(m[1], 16); return [(n >> 16 & 255) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
      const tint = () => {
        const cs = getComputedStyle(root), get = (k, fb) => rgb(cs.getPropertyValue(k) || '') || fb;
        // Light or dark follows the cell's actual surface (page mode or an enclosing .theme-dark band), not the html attribute.
        const bg = rgb(getComputedStyle(root.parentElement).backgroundColor.replace(/^rgba?\((\d+),\s*(\d+),\s*(\d+).*$/, (m, r, g, b) => '#' + [r, g, b].map(x => (+x).toString(16).padStart(2, '0')).join(''))) || [.96, .95, .93];
        const lum = 0.2126 * bg[0] + 0.7152 * bg[1] + 0.0722 * bg[2], dark = lum < 0.5, blue = bg[2] > bg[0] + 0.25 && bg[2] > bg[1] + 0.25;
        // On the brand band (a blue surface) the canvas screens onto the card (.globe--blend): the sphere body is kept
        // dark so it only lifts the card's own blue a little at the centre, the land dots come through light blue, and
        // a faint glow of the same blue softens the edge.
        root.classList.toggle('globe--blend', blue);
        if (blue) return { dark: 0.72, baseColor: get('--palette-blue-200', [.68, .71, 1]), markerColor: get('--palette-green-500', [0, .89, .46]), glowColor: get('--palette-blue-500', [.28, .36, 1]).map(c => c * 0.35), mapBrightness: 7, diffuse: 1.4 };
        return { dark: dark ? 1 : 0, baseColor: get(dark ? '--palette-blue-400' : '--palette-blue-300', [.38, .45, 1]), markerColor: get('--palette-green-500', [0, .89, .46]), glowColor: bg, mapBrightness: dark ? 6 : 8, diffuse: dark ? 1.2 : 1.6 };
      };
      const THETA = 0.22, badges = $$('[data-cobe-badge]', root);
      let phi = 4.4, theta = THETA, w = 0, h = 0, frame = 0, visible = false, T = tint(), dragging = false, dragX = 0, dragY = 0, vel = 0, velT = 0;
      // Pixel budget: the canvas is far larger than the cell (the sphere runs off three edges), and cobe shades every pixel
      // every frame, so the device-pixel ratio is capped to keep the buffer near a megapixel; this is what made scrolling
      // into the band stutter on integrated GPUs.
      const dprFor = () => Math.min(devicePixelRatio || 1, 2, 1040 / Math.max(1, canvas.clientWidth));
      let cw = 1, ch = 1;
      const size = () => { const dpr = dprFor(); cw = canvas.clientWidth; ch = canvas.clientHeight; w = cw * dpr; h = ch * dpr; };
      size();
      // A place on the sphere, in cobe's model space (its marker convention: lat/lon to a unit vector).
      const toVec = (lat, lon) => { const a = lat * Math.PI / 180, b = lon * Math.PI / 180 - Math.PI, c = Math.cos(a); return [-c * Math.cos(b), Math.sin(a), c * Math.sin(b)]; };
      const pins = badges.map(b => ({ el: b, v: toVec(+b.dataset.lat, +b.dataset.lon) }));
      // Where that place is on screen right now: cobe rotates the view ray by L(theta, phi) before sampling the map, so
      // the model point comes back to view space through the same matrix; the sphere spans 80% of the canvas.
      const project = () => {
        const c = Math.cos(theta), e = Math.sin(theta), d = Math.cos(phi), f = Math.sin(phi);
        pins.forEach(p => {
          const [x, y, z] = p.v;
          const hx = x * d + z * f, hy = x * f * e + y * c - z * d * e, hz = -x * f * c + y * e + z * d * c;
          const behind = hz < 0.08;
          p.el.classList.toggle('is-behind', behind);
          if (!behind) p.el.style.cssText = `--x:${((0.5 + 0.4 * hx) * cw).toFixed(1)}px;--y:${((0.5 - 0.4 * hy) * ch).toFixed(1)}px;--v:${Math.min(1, (hz - 0.08) / 0.35).toFixed(2)}`;  // px, moved by transform (no layout per frame)
        });
      };
      const g = createGlobe(canvas, {
        devicePixelRatio: dprFor(), width: w, height: h, phi, theta: THETA, dark: T.dark, diffuse: T.diffuse, mapSamples: 18000, mapBrightness: T.mapBrightness,
        baseColor: T.baseColor, markerColor: T.markerColor, glowColor: T.glowColor, opacity: 0.9,
        markers: pins.map(p => ({ location: [+p.el.dataset.lat, +p.el.dataset.lon], size: 0.06 })).concat([{ location: [40.71, -74.0], size: 0.04 }, { location: [51.5, -0.12], size: 0.04 }, { location: [12.97, 77.59], size: 0.05 }, { location: [35.68, 139.69], size: 0.04 }, { location: [-23.55, -46.63], size: 0.04 }, { location: [-33.87, 151.21], size: 0.03 }]),
        onRender(state) {
          if (dragging) { /* the pointer drives phi and theta */ }
          else {
            if (Math.abs(vel) > 0.0004) { phi += vel; vel *= 0.94; } else if (!reduce()) phi += 0.0022;  // a flick coasts, then the idle turn takes over
            if (Math.abs(velT) > 0.0004) { theta = clampT(theta + velT); velT *= 0.94; }
          }
          state.phi = phi; state.theta = theta; state.width = w; state.height = h;
          project();
          if (++frame % 45 === 0) { T = tint(); Object.assign(state, { dark: T.dark, baseColor: T.baseColor, markerColor: T.markerColor, glowColor: T.glowColor, mapBrightness: T.mapBrightness, diffuse: T.diffuse }); }
        }
      });
      root.__globe = g; requestAnimationFrame(() => root.classList.add('is-ready'));
      // Drag to spin (mouse, touch or pen), with a little momentum on release.
      const clampT = t => Math.max(-1.35, Math.min(1.35, t));  // tilt stops short of the poles so the view never flips
      canvas.addEventListener('pointerdown', ev => { dragging = true; dragX = ev.clientX; dragY = ev.clientY; vel = velT = 0; root.classList.add('is-dragging'); canvas.setPointerCapture(ev.pointerId); });
      canvas.addEventListener('pointermove', ev => {
        if (!dragging) return;
        const k = 3.2 / Math.max(1, canvas.clientWidth), dx = ev.clientX - dragX, dy = ev.clientY - dragY; dragX = ev.clientX; dragY = ev.clientY;
        // phi grows as the surface moves right and theta as it moves down, so the ground follows the pointer both ways.
        const dphi = dx * k, dth = dy * k; phi += dphi; theta = clampT(theta + dth); vel = dphi; velT = dth;
      });
      const release = () => { if (!dragging) return; dragging = false; root.classList.remove('is-dragging'); };
      canvas.addEventListener('pointerup', release); canvas.addEventListener('pointercancel', release); canvas.addEventListener('lostpointercapture', release);
      new ResizeObserver(() => { size(); g.resize(); }).observe(canvas);
      // Only spend GPU while the card is on screen.
      new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; g.toggle(visible); }), { threshold: 0.05 }).observe(root);
      // Live badges: numbers creep up, one at a time, with a small pop.
      const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(1) + 'M' : n >= 1e3 ? Math.round(n / 1e3) + 'K' : String(n);
      if (badges.length && !reduce()) setInterval(() => {
        if (!visible) return;
        const b = badges[Math.floor(Math.random() * badges.length)], num = $('.globe__num', b), v = +b.dataset.value + Math.round(1000 + Math.random() * 42000);
        b.dataset.value = v; num.textContent = fmt(v); num.classList.remove('is-bump'); void num.offsetWidth; num.classList.add('is-bump');
      }, 1900);
    });
    if (window.createGlobe) run();
    // Ponyo local patch: upstream lazy-loads /js/cobe.js here and 404s on Ponyo (wrong base). See SKILL.md "Local DS patches".
  };

  /* Init ---------------------------------------------------------------------- */
  DS.init = function (opts) {
    // Safe to call from the end of <body>: waits for the DOM (and chrome.js's mount) if needed.
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', () => DS.init(opts)); return; }
    opts = opts || {}; DS.base = opts.base || '';
    /* DS.theme.init(); */ DS.banners(); DS.nav(); DS.observe(); DS.illos(); DS.grids(); DS.sine(); DS.footerMark(); DS.subnav(); DS.panels(); DS.logoTicker(); DS.logoSwap(); DS.featureScroll(); DS.hrefs(); DS.gridOverlay(); DS.compare(); DS.countUp(); DS.quoteRotator(); DS.icons(); DS.eraCards(); /* DS.globe() + DS.cycleGroups() removed — see SKILL.md "Local DS patches" */ DS.machine.init(); DS.navCollapse(); DS.squareOnScroll();
    if (opts.sectionScroll) DS.sectionScroll();
  };
  document.addEventListener('ds:chrome-ready', () => { if (DS.icons) DS.icons(); });
  /* (function early() { let s = null; try { s = localStorage.getItem('dh-mode'); } catch (e) {} if (s) document.documentElement.setAttribute('data-theme', s); })(); */
})();
