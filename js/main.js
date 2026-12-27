/* ==========================================================================
   main.js — the free-fall engine for Rupesh Bhagwan Ishi's portfolio.
   Handles: text splitting, scroll-smoothed altitude, sky cross-fades,
   cloud parallax, actor figure-eight flight + elastic parachute, route flight,
   hero letter repulsion, card filters, copy-email toast, nav state, intro.
   ========================================================================== */
(function () {
  'use strict';

  const root = document.documentElement;
  const body = document.body;
  const CFG = window.PORTFOLIO || {};
  const $ = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.prototype.slice.call((c || document).querySelectorAll(s));
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const rampDown = (hi, lo, v) => 1 - smooth(lo, hi, v);   // 1 at >= hi, 0 at <= lo
  const fmt = (n) => Math.round(n).toLocaleString('en-US');

  const REDUCED = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || false;
  const HOVER = (window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches) || false;
  const START_ALT = CFG.startAltitude || 3800;
  const DEPLOY_ALT = CFG.deployAltitude || 1450;

  const S = {
    t: 0, sy: window.scrollY || 0, targetY: window.scrollY || 0, v: 0, alt: START_ALT, pa: 0,
    px: -9999, py: -9999,
    ax: 0, ay: 0, ar: 0, as: 1, aInit: false,
    bob: 0, bobV: 0,
    chute: 0, chuteV: 0, pend: 0, pendV: 0, landed: false, docked: false, gone: false, landedAt: -1,
    isDark: null, windPaused: null, starsPaused: null, lastAltScenery: -1, lastRailP: -1, lastSyScroll: -1
  };

  // cached measurements
  const M = {
    vw: 0, vh: 0, maxY: 1, landingTop: 0, gameTop: 0, secs: [], knots: [], way: [],
    clouds: [], stickers: [], rw: [], heroText: null, heroLetters: [], heroResting: true,
    route: null, introRunning: false, introStart: 0
  };

  // element refs
  const el = {
    actor: $('#actor'), actorBody: $('#actorBody'), actorSvg: $('#actorSvg'), actorWind: $('#actorWind'),
    altBadge: $('#altBadge'), altBadgeVal: $('#altBadgeVal'), altRail: $('#altRail'), hud: $('#hud'),
    introAlt: $('#introAlt'), toast: $('#toast'),
    skyStrato: $('.sky__layer--strato'), skyHigh: $('.sky__layer--high'), skyBright: $('.sky__layer--bright'),
    skySunset: $('.sky__layer--sunset'), skyDusk: $('.sky__layer--dusk'), skyHorizon: $('.sky__horizon'),
    skySun: $('.sky__sun'), skyStars: $('.sky__stars'),
    landing: $('#landing'), landingActor: $('#landingActor'), game: $('#game'),
    workGrid: $('#workGrid'), contactHead: $('#contactHead'), contactTitle: $('#contactTitle')
  };

  let art = null; // { chute, body } from ActorArt (sky character)

  // =========================================================================
  // 1. Text splitting
  // =========================================================================
  function splitHeroLine(elLine) {
    const text = elLine.dataset.text || elLine.textContent;
    elLine.textContent = '';
    Array.from(text).forEach((ch, i) => {
      if (ch === ' ') { elLine.appendChild(document.createTextNode(' ')); return; }
      const outer = document.createElement('span');
      outer.className = 'hl';
      outer.style.setProperty('--i', i);
      const inner = document.createElement('span');
      inner.className = 'hl__in';
      inner.textContent = ch;
      outer.appendChild(inner);
      elLine.appendChild(outer);
    });
  }

  function splitLine(elLine) {
    const text = elLine.dataset.text || elLine.textContent;
    elLine.dataset.text = text;
    elLine.textContent = '';
    let idx = 0;
    text.split(' ').forEach((word, wi, arr) => {
      const w = document.createElement('span');
      w.className = 'w';
      Array.from(word).forEach((ch) => {
        const s = document.createElement('span');
        s.className = 'ch';
        s.textContent = ch;
        s.style.setProperty('--i', idx);
        s.style.setProperty('--x', (((idx % 2) ? 1 : -1) * (3 + (idx * 7) % 11)) + 'px');
        s.style.setProperty('--r', (((idx % 3) - 1) * 5) + 'deg');
        w.appendChild(s);
        idx++;
      });
      elLine.appendChild(w);
      if (wi < arr.length - 1) elLine.appendChild(document.createTextNode(' '));
    });
  }

  function splitWords(elP) {
    const words = (elP.dataset.wordsText || elP.textContent).trim().split(/\s+/);
    elP.textContent = '';
    words.forEach((word, i, arr) => {
      const s = document.createElement('span');
      s.className = 'rw';
      s.textContent = word;
      elP.appendChild(s);
      if (i < arr.length - 1) elP.appendChild(document.createTextNode(' '));
    });
  }

  function initText() {
    // hero name: letters for the intro slam + cursor repulsion
    $$('.hero__line[data-split]').forEach(splitHeroLine);
    // every other headline: per-letter drop-in
    $$('[data-split]').forEach((node) => {
      if (node.closest('.hero__name')) return;
      splitLine(node);
    });
    if (el.contactTitle) el.contactTitle.setAttribute('aria-label', "Let's build something real.");
    const wt = document.getElementById('workTitle');
    if (wt) wt.setAttribute('aria-label', "Things I've shipped.");
    // sentence reveals
    $$('[data-words]').forEach((p) => { p.dataset.wordsText = p.textContent; splitWords(p); });
  }

  // =========================================================================
  // 2. Observers — reveal headlines, blocks and cards once
  // =========================================================================
  function initObservers() {
    if (!('IntersectionObserver' in window)) {
      $$('[data-split], .reveal, .card, .stop').forEach((n) => n.classList.add('is-in', 'is-visible', 'is-on'));
      return;
    }
    const headIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); headIO.unobserve(en.target); }
      });
    }, { threshold: 0.2, rootMargin: '0px 0px -6% 0px' });
    $$('[data-split]').forEach((n) => { if (!n.closest('.hero__name')) headIO.observe(n); });
    if (el.contactHead) headIO.observe(el.contactHead);

    const blockIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); blockIO.unobserve(en.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -4% 0px' });
    $$('.reveal, .card').forEach((n) => blockIO.observe(n));
  }

  // =========================================================================
  // 3. Work filters
  // =========================================================================
  let measureQueued = false;
  let resizeTimer = 0;
  function scheduleMeasure() {
    if (measureQueued) return;
    measureQueued = true;
    requestAnimationFrame(() => {
      measureQueued = false;
      measure();
      if (window.Game && window.Game.resize) window.Game.resize();
    });
  }
  function onResize() {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(scheduleMeasure, 150);
  }

  function initFilters() {
    const filters = $$('.filter');
    const cards = $$('#workGrid .card');
    filters.forEach((btn) => {
      btn.addEventListener('click', () => {
        const f = btn.dataset.filter || 'all';
        filters.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('is-active', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        cards.forEach((c) => {
          const match = f === 'all' ? true : f === 'featured' ? c.dataset.featured === 'true' : c.dataset.cat === f;
          c.classList.toggle('is-filtered', !match);
          if (match) {
            c.classList.remove('is-visible');
            // re-reveal after display flips (transition needs a frame)
            requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('is-visible')));
          }
        });
        setTimeout(scheduleMeasure, 80);
      });
    });
  }

  // =========================================================================
  // 4. Copy email + toast
  // =========================================================================
  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add('is-on');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.toast.classList.remove('is-on'), 2100);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) { /* fall through to legacy path */ }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
      document.body.appendChild(ta);
      ta.focus(); ta.select(); ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (e) { return false; }
  }

  function initCopy() {
    const btn = $('#copyEmail');
    if (!btn) return;
    let timer = 0;
    const label = btn.textContent;
    btn.addEventListener('click', async () => {
      const email = btn.dataset.email || CFG.email || '';
      const ok = await copyText(email);
      showToast((ok ? (CFG.copyToast || 'Copied!') : 'Copy failed') + ' ' + email);
      btn.textContent = ok ? 'Copied!' : 'Press Ctrl+C';
      clearTimeout(timer);
      timer = setTimeout(() => { btn.textContent = label; }, 1800);
    });
  }

  // =========================================================================
  // 5. Smooth anchor scrolling + active nav link
  // =========================================================================
  function initAnchors() {
    $$('a[href^="#"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        const id = href.slice(1);
        const target = document.getElementById(id);
        if (!target) return;
        e.preventDefault();
        const hudH = el.hud ? el.hud.offsetHeight : 64;
        const top = id === 'top' ? 0 : Math.max(0, target.getBoundingClientRect().top + (window.scrollY || 0) - hudH - 18);
        window.scrollTo({ top: id === 'top' ? 0 : top, behavior: REDUCED ? 'auto' : 'smooth' });
        if (history.replaceState) history.replaceState(null, '', href);
      });
    });
  }

  let activeNav = null;
  let navEls = [];
  function initNav() {
    navEls = $$('.hud__nav a').map((a) => ({ a, id: a.dataset.nav }));
  }
  function updateNav() {
    const probe = S.sy + M.vh * 0.42;
    let current = null;
    for (let i = 0; i < M.secs.length; i++) {
      const s = M.secs[i];
      if (probe >= s.top) current = s.name;
    }
    if (!current) current = 'hero';
    if (current === activeNav) return;
    activeNav = current;
    navEls.forEach(({ a, id }) => {
      const on = id === current;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }

  // =========================================================================
  // 6. Measurement
  // =========================================================================
  function measure() {
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const sy = window.scrollY || 0;
    M.vw = vw; M.vh = vh;
    M.maxY = Math.max(1, document.documentElement.scrollHeight - vh);
    S.targetY = sy;
    S.lastAltScenery = -1;
    S.lastRailP = -1;
    S.lastSyScroll = -1;
    const absTop = (node) => node.getBoundingClientRect().top + sy;
    M.landingTop = el.landing ? absTop(el.landing) : 0;
    M.gameTop = el.game ? absTop(el.game) : 0;

    // sections
    M.secs = ['hero', 'about', 'work', 'experience', 'contact'].map((name) => {
      const node = document.getElementById(name);
      const top = absTop(node);
      const h = node.offsetHeight;
      return { name, el: node, top, h, bottom: top + h, center: top + h / 2 };
    });
    const sec = (name) => M.secs.find((s) => s.name === name);

    // altitude knots: exact station readings at section tops
    const raw = [
      [0, START_ALT],
      [sec('about').top, 3000],
      [sec('work').top, 2000],
      [sec('experience').top, 1000],
      [sec('contact').top, 260],
      [M.maxY, 0]
    ];
    const knots = [];
    raw.forEach((k) => {
      const y = clamp(k[0], 0, M.maxY);
      if (knots.length && y <= knots[knots.length - 1][0] + 2) return;
      knots.push([y, k[1]]);
    });
    if (knots[knots.length - 1][0] < M.maxY) knots.push([M.maxY, 0]);
    if (knots[0][0] > 0) knots.unshift([0, START_ALT]);
    M.knots = knots;

    // Actor flight path. Horizontal is a continuous altitude-driven
    // figure-eight sweep across the viewport (20vw–75vw desktop,
    // 15vw–70vw mobile); these waypoints shape the vertical glide.
    const mobile = vw <= 720;
    const compact = vw <= 900;
    const actorW = mobile ? 72 : 96;
    const actorH = mobile ? 84 : 110;
    M.actorW = actorW;
    M.actorH = actorH;
    M.mobile = mobile;
    M.sweep = mobile ? { min: 0.15, max: 0.70 } : { min: 0.20, max: 0.75 };
    const hero = sec('hero'), about = sec('about'), work = sec('work'), exp = sec('experience'), contact = sec('contact');
    const paOf = (y) => clamp(y / M.maxY, 0, 1);
    const rawWay = compact ? [
      { y: 0, yf: 0.82, s: 0.98 },
      { y: hero.bottom - vh * 0.62, yf: 0.6, s: 0.98 },
      { y: about.top + about.h * 0.42 - vh * 0.15, yf: 0.52, s: 0.96 },
      { y: work.top + work.h * 0.36 - vh * 0.1, yf: 0.52, s: 0.94 },
      { y: exp.top + exp.h * 0.34 - vh * 0.1, yf: 0.52, s: 0.96 },
      { y: contact.top - vh * 0.05, yf: 0.5, s: 0.98 },
      { y: contact.top + contact.h * 0.4, yf: 0.48, s: 0.94 },
      { y: M.maxY, yf: 0.48, s: 0.94 }
    ] : [
      { y: 0, yf: 0.58, s: 1.0 },
      { y: hero.bottom - vh * 0.62, yf: 0.48, s: 0.98 },
      { y: about.top + about.h * 0.42 - vh * 0.15, yf: 0.5, s: 0.95 },
      { y: work.top + work.h * 0.36 - vh * 0.1, yf: 0.42, s: 0.92 },
      { y: exp.top + exp.h * 0.34 - vh * 0.1, yf: 0.52, s: 0.95 },
      { y: contact.top - vh * 0.05, yf: 0.5, s: 0.98 },
      { y: contact.top + contact.h * 0.4, yf: 0.48, s: 0.95 },
      { y: M.maxY, yf: 0.5, s: 0.95 }
    ];
    const way = [];
    rawWay.forEach((w) => {
      const at = paOf(w.y);
      if (way.length && at <= way[way.length - 1].at + 0.004) return;
      way.push({ at, y: w.yf, s: w.s });
    });
    if (way.length < 2) way.push({ at: 1, y: 0.5, s: 0.95 });
    if (way[way.length - 1].at < 1) way[way.length - 1].at = 1;
    M.way = way;

    // landing pad (the same character waiting at 0 m) for the touchdown glide
    const stage = $('.landing__stage');
    if (stage) {
      const sr = stage.getBoundingClientRect();
      M.landingSpot = {
        x: sr.left + sr.width / 2,
        y: sr.top + sy + sr.height - actorH / 2
      };
    } else {
      M.landingSpot = { x: vw / 2, y: vh * 0.62 };
    }

    // hero letters: base layout + geometry for repulsion
    const heroName = $('#heroName');
    if (heroName) {
      const r = heroName.getBoundingClientRect();
      M.heroText = { left: r.left, top: r.top + sy, w: r.width, h: r.height };
      M.heroLetters = $$('.hl', heroName).map((node) => {
        const b = node.getBoundingClientRect();
        const L = node._st || (node._st = { el: node, x: 0, y: 0, vx: 0, vy: 0 });
        L.bx = b.left - r.left; L.by = b.top - r.top; L.w = b.width; L.h = b.height;
        return L;
      });
    }

    // reveal-word positions (About lead)
    M.rw = $$('.rw').map((node) => {
      const r = node.getBoundingClientRect();
      return { el: node, top: r.top + sy, h: r.height, o: -1 };
    });

    // clouds: layer centre for parallax + drift params
    M.clouds = $$('.cloud').map((node) => {
      const host = node.closest('section') || node.closest('.strip');
      const hr = host.getBoundingClientRect();
      return {
        el: node,
        cx: hr.top + sy + hr.height / 2,
        drift: parseFloat(node.dataset.drift) || 24,
        dur: parseFloat(node.dataset.dur) || 80,
        sp: parseFloat(node.dataset.sp) || 0.1,
        phase: parseFloat(node.dataset.phase) || 0,
        o: -1
      };
    });

    // stickers
    const aboutSec = sec('about');
    M.stickers = $$('.sticker').map((node) => ({
      el: node,
      sp: parseFloat(node.dataset.sp) || 0.1,
      center: aboutSec.center
    }));

    // route (desktop only draws the SVG trail; stops work on all sizes)
    const route = $('#route');
    if (route) {
      const rTop = absTop(route);
      const rH = route.offsetHeight;
      const R = { top: rTop, h: rH, stops: [], desktop: false };
      $$('.stop', route).forEach((st) => {
        const b = st.getBoundingClientRect();
        const relTop = b.top + sy - rTop;
        const nodeRel = relTop + Math.min(38, st.offsetHeight * 0.3);
        const th = clamp((nodeRel - 16) / Math.max(1, rH), 0, 1);
        if (!st._th) st._th = th;
        R.stops.push({ el: st, th, on: false });
      });
      if (window.innerWidth > 860) {
        const svg = $('#routeSvg');
        const dots = $('#routeDots');
        const trail = $('#routeTrail');
        const plane = $('#routePlane');
        if (svg && dots && trail && typeof trail.getTotalLength === 'function') {
          const w = route.clientWidth;
          const h = rH;
          const cx = w / 2;
          const A = Math.min(26, w * 0.022);
          const wav = 168;
          let d = '';
          for (let y = 0; y <= h; y += 12) {
            const x = cx + Math.sin((y / wav) * Math.PI) * A;
            d += (y === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + y.toFixed(1);
          }
          svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
          dots.setAttribute('d', d);
          trail.setAttribute('d', d);
          trail.setAttribute('pathLength', '1');
          trail.style.strokeDasharray = '1';
          R.desktop = true;
          R.w = w; R.h = h; R.wav = wav; R.A = A; R.cx = cx;
          R.path = trail; R.len = Math.max(1, trail.getTotalLength()); R.plane = plane;
        }
      }
      M.route = R;
      R.lastP = -1;
    }
  }

  function altitudeAt(y) {
    const K = M.knots;
    if (!K.length) return START_ALT;
    if (y <= K[0][0]) return K[0][1];
    for (let i = 1; i < K.length; i++) {
      if (y <= K[i][0]) {
        const t = (y - K[i - 1][0]) / Math.max(1, K[i][0] - K[i - 1][0]);
        return lerp(K[i - 1][1], K[i][1], t);
      }
    }
    return 0;
  }

  // =========================================================================
  // 7. Per-frame scenery
  // =========================================================================
  let lastAltTxt = '';
  function frameScenery() {
    const alt = S.alt;
    const railP = clamp((START_ALT - alt) / START_ALT, 0, 1);
    S.pa = clamp(S.sy / M.maxY, 0, 1);

    if (alt !== S.lastAltScenery) {
      S.lastAltScenery = alt;
      // sky layers
      const high = rampDown(3350, 2750, alt);
      const bright = rampDown(2850, 2250, alt);
      const sunset = rampDown(1700, 950, alt);
      const dusk = rampDown(520, 130, alt);
      const topStars = smooth(3350, 3680, alt);
      const starsOp = clamp(Math.max(topStars * 0.5, dusk), 0, 1);

      if (el.skyHigh) el.skyHigh.style.opacity = high.toFixed(3);
      if (el.skyBright) el.skyBright.style.opacity = bright.toFixed(3);
      if (el.skySunset) el.skySunset.style.opacity = sunset.toFixed(3);
      if (el.skyDusk) el.skyDusk.style.opacity = dusk.toFixed(3);
      if (el.skyHorizon) el.skyHorizon.style.opacity = clamp(sunset * 0.9 * (1 - dusk * 0.55) + dusk * 0.22, 0, 1).toFixed(3);
      if (el.skySun) {
        el.skySun.style.opacity = (clamp(sunset * 1.1, 0, 1) * (1 - dusk * 0.9)).toFixed(3);
        const sunY = lerp(94, 9, smooth(330, 1500, alt));
        el.skySun.style.transform = 'translate3d(0,' + sunY.toFixed(2) + 'vh,0)';
      }
      if (el.skyStars) {
        el.skyStars.style.opacity = starsOp.toFixed(3);
        const starsPaused = starsOp <= 0.001;
        if (starsPaused !== S.starsPaused) {
          S.starsPaused = starsPaused;
          el.skyStars.classList.toggle('is-paused', starsPaused);
        }
      }

      const isDark = alt > 2540 || alt < 560;
      if (isDark !== S.isDark) {
        S.isDark = isDark;
        body.classList.toggle('is-dark', isDark);
      }

      // HUD badge + rail
      const altTxt = fmt(alt) + ' m';
      if (altTxt !== lastAltTxt) {
        lastAltTxt = altTxt;
        if (el.altBadgeVal) el.altBadgeVal.textContent = altTxt;
        if (el.altBadge) el.altBadge.setAttribute('aria-label', 'Altitude: ' + altTxt);
      }
      if (el.altRail && Math.abs(railP - S.lastRailP) > 1e-4) {
        S.lastRailP = railP;
        el.altRail.style.setProperty('--p', railP.toFixed(4));
      }
    }

    // clouds drift + parallax
    const mid = S.sy + M.vh * 0.5;
    for (let i = 0; i < M.clouds.length; i++) {
      const c = M.clouds[i];
      if (Math.abs(c.cx - mid) > M.vh * 1.7) continue;
      const dx = Math.sin((S.t * Math.PI * 2) / c.dur + c.phase) * c.drift;
      const dy = clamp((mid - c.cx) * c.sp, -200, 200);
      c.el.style.transform = 'translate3d(' + dx.toFixed(2) + 'px,' + dy.toFixed(2) + 'px,0)';
    }

    if (S.sy !== S.lastSyScroll) {
      S.lastSyScroll = S.sy;
      // about stickers
      for (let i = 0; i < M.stickers.length; i++) {
        const s = M.stickers[i];
        const sy = clamp((mid - s.center) * s.sp, -70, 70);
        s.el.style.setProperty('--sy', sy.toFixed(1) + 'px');
      }

      // word-by-word lead reveal
      for (let i = 0; i < M.rw.length; i++) {
        const w = M.rw[i];
        if (Math.abs(w.top - mid) > M.vh * 1.6) continue;
        const t = clamp((S.sy + M.vh * 0.84 - w.top - i * 2.5) / 96, 0, 1);
        const o = Math.round(lerp(0.2, 1, t) * 100) / 100;
        if (o !== w.o) { w.o = o; w.el.style.opacity = o; }
      }
    }
  }

  function frameRoute() {
    const R = M.route;
    if (!R) return;
    const p = clamp((S.sy + M.vh * 0.78 - R.top) / (R.h + M.vh * 0.33), 0, 1);
    if (Math.abs(p - R.lastP) < 1e-5) return;
    R.lastP = p;
    for (let i = 0; i < R.stops.length; i++) {
      const st = R.stops[i];
      const on = p >= st.th;
      if (on !== st.on) {
        st.on = on;
        st.el.classList.toggle('is-on', on);
      }
    }
    if (!R.desktop || !R.path || typeof R.path.getPointAtLength !== 'function') return;
    R.path.style.strokeDashoffset = (1 - p).toFixed(4);
    if (R.plane) {
      const pt = R.path.getPointAtLength(p * R.len);
      const pt2 = R.path.getPointAtLength(clamp(p * R.len + 10, 0, R.len));
      const pt1 = R.path.getPointAtLength(clamp(p * R.len - 10, 0, R.len));
      const ang = Math.atan2(pt2.y - pt1.y, pt2.x - pt1.x) * 180 / Math.PI;
      R.plane.style.transform = 'translate3d(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px,0) translate(-50%,-50%) rotate(' + ang.toFixed(1) + 'deg)';
      R.plane.style.opacity = String(clamp(Math.min(p * 24, (1 - p) * 24), 0, 1));
    }
  }

  // =========================================================================
  // 8. Hero letter repulsion
  // =========================================================================
  function frameHeroLetters(dt) {
    if (REDUCED || !M.heroText || !M.heroLetters.length) return;
    if (S.sy > M.vh * 1.4 && M.heroResting) return;
    const HT = M.heroText;
    const R = 150;
    let anyMoved = false;
    for (let i = 0; i < M.heroLetters.length; i++) {
      const L = M.heroLetters[i];
      let fx = 0, fy = 0;
      if (S.px > -5000 && S.sy <= M.vh * 1.4) {
        const cx = HT.left + L.bx + L.w / 2;
        const cy = HT.top + L.by + L.h / 2 - S.sy;
        const dx = cx - S.px, dy = cy - S.py;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / R) * 5200;
          fx = (dx / d) * f; fy = (dy / d) * f;
        }
      }
      const ax = -L.x * 170 - L.vx * 15 + fx;
      const ay = -L.y * 170 - L.vy * 15 + fy;
      L.vx += ax * dt; L.vy += ay * dt;
      L.x += L.vx * dt; L.y += L.vy * dt;
      if (Math.abs(L.x) < 0.02 && Math.abs(L.y) < 0.02 && Math.abs(L.vx) < 0.05 && Math.abs(L.vy) < 0.05) {
        if (L.moved !== false) { L.moved = false; L.x = L.y = L.vx = L.vy = 0; L.el.style.transform = ''; }
        continue;
      }
      L.moved = true;
      anyMoved = true;
      L.el.style.transform = 'translate3d(' + L.x.toFixed(2) + 'px,' + L.y.toFixed(2) + 'px,0)';
    }
    M.heroResting = !anyMoved;
  }

  // =========================================================================
  // 9. Actor
  // =========================================================================
  function actorWay(pa) {
    const K = M.way;
    if (!K.length) return { y: 0.55, s: 0.95 };
    if (pa <= K[0].at) return K[0];
    for (let i = 1; i < K.length; i++) {
      if (pa <= K[i].at) {
        const a = K[i - 1], b = K[i];
        let t = (pa - a.at) / Math.max(1e-6, b.at - a.at);
        t = t * t * (3 - 2 * t);
        return { y: lerp(a.y, b.y, t), s: lerp(a.s, b.s, t) };
      }
    }
    return K[K.length - 1];
  }

  function frameActor(dt) {
    const alt = S.alt;
    const w = actorWay(S.pa);
    const mobile = M.mobile != null ? M.mobile : M.vw <= 720;
    const sweep = M.sweep || (mobile ? { min: 0.15, max: 0.70 } : { min: 0.20, max: 0.75 });

    // ----- horizontal S-curve / figure-eight gliding (3,800 m -> 0 m) -----
    // x = centre + amplitude * cos(theta) sweeps between the viewport bounds;
    // the double-frequency vertical term traces the figure-eight cross-over.
    const fallP = clamp((START_ALT - alt) / Math.max(1, START_ALT), 0, 1);
    const theta = fallP * Math.PI * 2 * 3;
    const cxFrac = (sweep.min + sweep.max) / 2;
    const ampFrac = (sweep.max - sweep.min) / 2;
    const xFrac = cxFrac + ampFrac * Math.cos(theta);
    const minX = sweep.min * M.vw;
    const maxX = sweep.max * M.vw;
    const approaching = alt <= 50;                                  // 1,450 m -> 50 m canopy ride
    const touch = alt <= 50 ? smooth(50, 0, alt) : 0;               // 0 at 50 m -> 1 at 0 m
    const fig8 = REDUCED ? 0 : Math.sin(theta * 2) * (mobile ? 7 : 14) * (1 - touch);

    // ----- scroll-velocity banking / dive tilt (18deg -> -18deg) -----
    // Descending scroll increases theta: sin(theta) > 0 means the rider is
    // travelling left, so the bank tilts negative; scrolling up flips it.
    const scrollSign = S.v >= 0 ? 1 : -1;
    const bankTarget = REDUCED ? 0
      : clamp(-Math.sin(theta) * 18 * scrollSign, -18, 18);

    // ----- damped pendulum swing under canopy (1,450 m -> 50 m) -----
    // rotate(sin(time) * 10deg + scrollVelocity * 0.4)
    const scrollVelocity = clamp(S.v * 0.016, -12, 12); // ~px per 60fps frame
    const pendTarget = REDUCED ? 0 : Math.sin(S.t * 1.65) * 10 + scrollVelocity * 0.4;
    // vertical spring-lag bobbing driven by live scroll velocity
    const bobDrive = REDUCED ? 0 : clamp(-S.v * 0.016, -40, 40);

    // ----- springs (sub-stepped so the chute pop is frame-rate independent) -----
    // Parachute opens at 1,450 m: under-damped pop scale(0)->1.08->1.
    const wantChute = alt <= DEPLOY_ALT && alt > 0 ? 1 : 0;
    const steps = Math.max(1, Math.ceil(dt * 240));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      S.chuteV += ((wantChute - S.chute) * 90 - S.chuteV * 11.7) * h;
      S.chute += S.chuteV * h;
      if (S.chute < 0) { S.chute = 0; S.chuteV = 0; }
      if (!REDUCED) {
        S.pendV += ((pendTarget - S.pend) * 70 - S.pendV * 8) * h;
        S.pend += S.pendV * h;
        S.bobV += ((bobDrive - S.bob) * 42 - S.bobV * 6.2) * h;
        S.bob += S.bobV * h;
      }
    }
    if (REDUCED) { S.chute = wantChute; S.chuteV = 0; S.pend = 0; S.pendV = 0; S.bob = 0; S.bobV = 0; }
    S.pend = clamp(S.pend, -17, 17);
    S.bob = clamp(S.bob, -48, 48);

    const chuteScale = Math.max(0, Math.min(1.2, S.chute));
    const openK = clamp(chuteScale, 0, 1);
    const freefall = alt > DEPLOY_ALT;
    const state = freefall ? 'fall'
      : openK > 0.45 ? (approaching ? 'landing' : 'parachute')
      : 'deploying';

    let rotT = freefall ? bankTarget : (REDUCED ? 0 : S.pend);
    rotT = lerp(rotT, 0, touch);

    // ----- continuous idle hover + flutter (sin(time * 2.5) * 8px) -----
    const hover = REDUCED ? 0 : Math.sin(S.t * 2.5) * 8 * (1 - touch * 0.85);

    let tx = clamp(xFrac * M.vw, minX, maxX);
    let ty = w.y * M.vh + fig8 + S.bob;
    let scaleT = w.s;

    // ----- smooth touchdown at 0 m: glide into the landing spot -----
    const spot = M.landingSpot || { x: M.vw / 2, y: M.vh * 0.62 };
    if (touch > 0) {
      tx = lerp(tx, spot.x, touch);
      ty = lerp(ty, spot.y - S.sy, touch);
      scaleT = lerp(scaleT, 1, touch);
    }

    if (!S.aInit) { S.ax = tx; S.ay = ty; S.ar = rotT; S.as = scaleT; S.aInit = true; }
    // Tighter follow as the rider flares into the landing spot.
    const k = 1 - Math.exp(-dt * (8.5 + 12 * touch));
    S.ax = lerp(S.ax, tx, k);
    S.ay = lerp(S.ay, ty, k);
    S.ar = lerp(S.ar, rotT, k);
    S.as = lerp(S.as, scaleT, k);
    if (touch <= 0) S.ax = clamp(S.ax, minX, maxX);

    // Keep the head (and an open canopy) inside the viewport on short screens.
    const H = M.actorH || 110;
    const topExtent = (H * 0.5 + H * 0.52 * openK) * S.as;
    const drawAy = Math.max(S.ay, topExtent + 12) + hover;

    // Hand-off: the fixed rider fades once it has settled on the landing pad.
    const gone = S.landed || (REDUCED && alt <= 1.5);
    const wasGone = S.gone;
    if (el.actor && gone !== wasGone) {
      S.gone = gone;
      el.actor.classList.toggle('is-gone', gone);
    }

    // Wind streaks: always active during high-altitude free-fall, boosted by scroll speed.
    if (el.actorWind) {
      const speedK = clamp(0.55 + Math.abs(S.v) / 2600, 0.55, 1);
      const windOp = (REDUCED || gone) ? 0 : (1 - openK) * (freefall ? speedK : 0.16) * (1 - touch);
      const windPaused = windOp <= 0.001;
      if (windPaused !== S.windPaused) {
        S.windPaused = windPaused;
        el.actorWind.classList.toggle('is-paused', windPaused);
      }
      el.actorWind.style.opacity = windOp.toFixed(3);
    }

    if (gone && wasGone && wantChute === 0 && alt <= 0) return;

    if (el.actor) {
      if (el.actor.dataset.state !== state) el.actor.dataset.state = state;
      el.actor.style.transform =
        'translate3d(' + S.ax.toFixed(2) + 'px,' + drawAy.toFixed(2) + 'px,0) rotate(' + S.ar.toFixed(2) + 'deg) scale(' + S.as.toFixed(4) + ')';
    }

    if (art) {
      // chute pops from the shoulders (pivot at y = -45 in compact art) and
      // folds away cleanly over the final few metres of touchdown.
      const fold = alt <= 10 ? smooth(10, 0, alt) : 0;
      const cs = chuteScale * (1 - 0.85 * fold);
      art.chute.setAttribute('transform', 'translate(0 -45) scale(' + cs.toFixed(4) + ') translate(0 45)');
      art.chute.style.opacity = (clamp(chuteScale * 2.2, 0, 1) * (1 - fold)).toFixed(3);

      // body bob + tilt (upright hang under canopy, air-balance in free-fall)
      const bob = REDUCED ? 0 : openK > 0.45 ? Math.sin(S.t * 1.5) * 2.4 : Math.sin(S.t * 2.4) * 1.5;
      const tilt = REDUCED ? 0 : openK > 0.45 ? Math.sin(S.t * 1.15 + 0.6) * 1.1 : Math.sin(S.t * 1.8) * 1.2;
      art.body.setAttribute('transform', 'translate(0 ' + bob.toFixed(2) + ') rotate(' + tilt.toFixed(2) + ' 0 -8)');
    }
  }

  // =========================================================================
  // 10. Landing banner
  // =========================================================================
  function frameLanding() {
    if (!el.landing) return;
    const rTop = M.landingTop - S.sy;
    const alt = S.alt;
    // Touchdown at 0 m: wait until the gliding rider has actually settled on
    // the pad (within a few px), then the landing stage takes over.
    const spot = M.landingSpot || { x: M.vw / 2, y: 0 };
    const spotDist = Math.hypot(S.ax - spot.x, S.ay - (spot.y - S.sy));
    const settled = REDUCED || spotDist < 14;
    const landed = alt <= 2 && (rTop < M.vh * 0.98 || alt <= 0.5) && settled;
    if (landed !== S.landed) {
      S.landed = landed;
      S.landedAt = landed ? S.t : -1;
      el.landing.classList.toggle('is-landed', landed);
    }
    // Seamless dock: after the touchdown beat (or once the runner track
    // scrolls in), the landing character hands off to the mini-game runner.
    if (el.game) {
      const grTop = M.gameTop - S.sy;
      // Hold the "Touchdown. Mug intact." beat for a moment before the
      // landing character hands off to the runner inside the mini-game.
      const docked = grTop < M.vh * 0.84 && S.landed && (S.t - S.landedAt > 1.0);
      if (docked !== S.docked) {
        S.docked = docked;
        el.landing.classList.toggle('is-docked', docked);
        el.game.classList.toggle('is-docked', docked);
      }
    }
  }

  // =========================================================================
  // 11. Intro + tick
  // =========================================================================
  function endIntro() {
    if (!M.introRunning) return;
    M.introRunning = false;
    root.classList.remove('has-intro', 'intro-run');
    scheduleMeasure();
  }

  function startIntro() {
    if (REDUCED) { root.classList.remove('has-intro'); return; }
    if (Math.abs(window.scrollY || 0) > 12) { endIntro(); return; }
    root.classList.add('has-intro', 'intro-run');
    M.introRunning = true;
    M.introStart = performance.now();
    setTimeout(endIntro, 3450);
  }

  function frameIntro(now) {
    if (!M.introRunning || !el.introAlt) return;
    const p = clamp((now - M.introStart) / 840, 0, 1);
    const a = START_ALT * (1 - Math.pow(1 - p, 2.2));
    el.introAlt.textContent = fmt(a) + ' m';
  }

  let lastNow = 0;
  let mainRaf = 0;
  function tick(now) {
    if (document.hidden) {
      mainRaf = 0;
      lastNow = 0;
      return;
    }
    mainRaf = requestAnimationFrame(tick);
    if (!lastNow) lastNow = now;
    let dt = (now - lastNow) / 1000;
    lastNow = now;
    if (dt > 0.05) dt = 0.05;
    if (dt <= 0) dt = 0.016;
    S.t += dt;

    frameIntro(now);

    const target = S.targetY;
    const prev = S.sy;
    if (REDUCED) {
      S.sy = target;
    } else {
      S.sy = lerp(S.sy, target, 1 - Math.exp(-dt * 9));
      if (Math.abs(target - S.sy) < 0.06) S.sy = target;
    }
    S.v = (S.sy - prev) / dt;
    S.alt = altitudeAt(S.sy);

    frameScenery();
    frameRoute();
    frameHeroLetters(dt);
    frameLanding();
    frameActor(dt);
    updateNav();
  }

  // =========================================================================
  // 12. Boot
  // =========================================================================
  function boot() {
    if (window.Covers) { window.Covers.init(); window.Covers.stickers(); }
    if (window.Sky) window.Sky.init();

    initText();
    initObservers();
    initFilters();
    initCopy();
    initAnchors();
    initNav();

    if (window.ActorArt && el.actorSvg) art = window.ActorArt.build(el.actorSvg, { uid: 'sky' });
    if (window.ActorArt && el.landingActor) {
      window.ActorArt.build(el.landingActor, { uid: 'land', noChute: true, viewBox: '-58 -70 116 132' });
    }

    // pointer for hero letters
    if (HOVER) {
      window.addEventListener('pointermove', (e) => { S.px = e.clientX; S.py = e.clientY; }, { passive: true });
      document.addEventListener('pointerleave', () => { S.px = -9999; S.py = -9999; });
    }

    window.addEventListener('scroll', () => {
      S.targetY = window.scrollY || window.pageYOffset || 0;
    }, { passive: true });

    // measure now, after fonts load, and on debounced resize
    measure();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(scheduleMeasure);
    window.addEventListener('load', scheduleMeasure);
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('orientationchange', onResize, { passive: true });

    document.addEventListener('visibilitychange', () => {
      const hidden = document.hidden;
      root.classList.toggle('is-hidden', hidden);
      if (hidden) {
        if (mainRaf) { cancelAnimationFrame(mainRaf); mainRaf = 0; }
        lastNow = 0;
      } else if (!mainRaf) {
        lastNow = 0;
        mainRaf = requestAnimationFrame(tick);
      }
    });

    // skip the opening sequence as soon as the visitor interacts
    const skip = () => { if (M.introRunning) endIntro(); };
    ['wheel', 'touchstart', 'keydown'].forEach((n) => window.addEventListener(n, skip, { passive: true }));

    // hero letters start at real position even when the page opens mid-scroll
    S.sy = window.scrollY || 0;
    S.targetY = S.sy;
    S.alt = altitudeAt(S.sy);

    // first paint, then intro
    frameScenery();
    frameActor(0.016);
    requestAnimationFrame(() => {
      measure();
      startIntro();
    });
    if (!document.hidden) mainRaf = requestAnimationFrame(tick);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
