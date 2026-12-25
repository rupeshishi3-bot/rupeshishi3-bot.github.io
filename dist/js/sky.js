/* ==========================================================================
   sky.js — procedurally painted cloud sprites + layer placement.
   Clouds are generated on small offscreen canvases (soft overlapping puffs)
   and inserted as absolutely-positioned <i class="cloud"> nodes. Main.js then
   drifts and parallaxes them each frame. No image assets are downloaded.
   ========================================================================== */
(function () {
  'use strict';

  function rng(seed) {
    let s = seed | 0;
    return function () {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const TONES = {
    day: ['rgba(255,255,255,.99)', 'rgba(250,252,255,.92)'],
    cool: ['rgba(240,248,255,.97)', 'rgba(196,224,255,.8)'],
    mist: ['rgba(235,245,255,.9)', 'rgba(190,216,250,.55)'],
    warm: ['rgba(255,242,226,.99)', 'rgba(255,198,158,.86)'],
    dusk: ['rgba(150,128,186,.62)', 'rgba(86,74,140,.52)']
  };

  const cache = {};
  function cloudURL(tone, variant) {
    const key = tone + ':' + variant;
    if (cache[key]) return cache[key];
    const r = rng(1000 + variant * 97 + tone.charCodeAt(0) * 13);
    const W = 480, H = 240;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext && c.getContext('2d');
    if (!g) return '';
    const t = TONES[tone] || TONES.day;

    const puffs = 9 + Math.floor(r() * 4);
    for (let i = 0; i < puffs; i++) {
      const u = i / (puffs - 1);
      const arch = Math.sin(u * Math.PI);
      const cx = 78 + u * 324 + (r() - 0.5) * 28;
      const cy = 152 - arch * (36 + r() * 38) + (r() - 0.5) * 16;
      const rad = 40 + arch * 60 + r() * 22;
      const grd = g.createRadialGradient(cx, cy - rad * 0.18, rad * 0.08, cx, cy, rad);
      grd.addColorStop(0, t[0]);
      grd.addColorStop(0.52, t[1]);
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.beginPath();
      g.arc(cx, cy, rad, 0, Math.PI * 2);
      g.fill();
    }
    // soft flat base wisps
    for (let i = 0; i < 4; i++) {
      const cx = 120 + r() * 240, cy = 178 + r() * 18;
      const rx = 110 + r() * 60, ry = 16 + r() * 10;
      const grd = g.createRadialGradient(cx, cy, 2, cx, cy, rx);
      grd.addColorStop(0, t[1]);
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.save();
      g.translate(cx, cy); g.scale(1, ry / rx); g.translate(-cx, -cy);
      g.fillStyle = grd;
      g.beginPath(); g.arc(cx, cy, rx, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    const url = c.toDataURL('image/png');
    cache[key] = url;
    return url;
  }

  // x / y in % of the section box, w in vw, d = drift amplitude (px), dur = drift period (s),
  // sp = how strongly the cloud lags behind scroll (parallax), op = opacity.
  const LAYERS = {
    hero: [
      { x: -8, y: 60, w: 46, tone: 'cool', op: 0.55, d: 30, dur: 74, sp: 0.10, v: 0 },
      { x: 22, y: 72, w: 40, tone: 'mist', op: 0.45, d: 24, dur: 92, sp: 0.06, v: 1 },
      { x: 57, y: 68, w: 50, tone: 'cool', op: 0.5, d: 34, dur: 82, sp: 0.09, v: 2 },
      { x: 80, y: 80, w: 36, tone: 'mist', op: 0.4, d: 22, dur: 98, sp: 0.05, v: 3 }
    ],
    heroFront: [
      { x: -13, y: 82, w: 54, tone: 'day', op: 0.93, d: 42, dur: 66, sp: 0.16, v: 0 },
      { x: 56, y: 90, w: 50, tone: 'cool', op: 0.9, d: 38, dur: 76, sp: 0.13, v: 1 },
      { x: 82, y: 64, w: 30, tone: 'mist', op: 0.6, d: 20, dur: 90, sp: 0.18, v: 2 }
    ],
    about: [
      { x: -12, y: 3, w: 38, tone: 'cool', op: 0.8, d: 32, dur: 78, sp: 0.12, v: 0 },
      { x: 64, y: 1, w: 44, tone: 'day', op: 0.85, d: 38, dur: 88, sp: 0.1, v: 1 },
      { x: -15, y: 46, w: 34, tone: 'mist', op: 0.5, d: 26, dur: 96, sp: 0.14, v: 2 },
      { x: 76, y: 58, w: 42, tone: 'cool', op: 0.72, d: 36, dur: 84, sp: 0.11, v: 3 },
      { x: 28, y: 85, w: 46, tone: 'day', op: 0.62, d: 34, dur: 100, sp: 0.09, v: 0 },
      { x: -10, y: 91, w: 36, tone: 'mist', op: 0.5, d: 24, dur: 106, sp: 0.13, v: 1 }
    ],
    work: [
      { x: -9, y: 2, w: 40, tone: 'day', op: 0.9, d: 36, dur: 82, sp: 0.12, v: 0 },
      { x: 66, y: -2, w: 44, tone: 'cool', op: 0.8, d: 40, dur: 92, sp: 0.1, v: 1 },
      { x: 77, y: 40, w: 36, tone: 'day', op: 0.68, d: 30, dur: 86, sp: 0.14, v: 2 },
      { x: -12, y: 56, w: 38, tone: 'mist', op: 0.6, d: 28, dur: 100, sp: 0.11, v: 3 },
      { x: 22, y: 90, w: 48, tone: 'day', op: 0.74, d: 38, dur: 96, sp: 0.1, v: 0 },
      { x: 70, y: 84, w: 40, tone: 'cool', op: 0.6, d: 32, dur: 108, sp: 0.13, v: 1 }
    ],
    experience: [
      { x: -8, y: 0, w: 42, tone: 'warm', op: 0.9, d: 36, dur: 84, sp: 0.12, v: 0 },
      { x: 62, y: 3, w: 46, tone: 'warm', op: 0.8, d: 40, dur: 94, sp: 0.1, v: 1 },
      { x: 75, y: 44, w: 38, tone: 'warm', op: 0.65, d: 30, dur: 90, sp: 0.14, v: 2 },
      { x: -12, y: 64, w: 40, tone: 'warm', op: 0.7, d: 28, dur: 102, sp: 0.11, v: 3 },
      { x: 28, y: 91, w: 46, tone: 'dusk', op: 0.55, d: 34, dur: 110, sp: 0.09, v: 0 }
    ],
    contact: [
      { x: -10, y: 8, w: 40, tone: 'dusk', op: 0.5, d: 26, dur: 96, sp: 0.12, v: 0 },
      { x: 62, y: 18, w: 44, tone: 'dusk', op: 0.42, d: 30, dur: 104, sp: 0.1, v: 1 },
      { x: 18, y: 62, w: 46, tone: 'dusk', op: 0.32, d: 28, dur: 112, sp: 0.08, v: 2 },
      { x: 72, y: 74, w: 38, tone: 'dusk', op: 0.3, d: 24, dur: 118, sp: 0.1, v: 3 }
    ]
  };

  function init() {
    Object.keys(LAYERS).forEach((name, li) => {
      const host = document.querySelector('[data-clouds="' + name + '"]');
      if (!host) return;
      const frag = document.createDocumentFragment();
      LAYERS[name].forEach((c, i) => {
        const url = cloudURL(c.tone, c.v);
        if (!url) return;
        const el = document.createElement('i');
        el.className = 'cloud';
        el.style.left = c.x + '%';
        el.style.top = c.y + '%';
        el.style.width = c.w + 'vw';
        el.style.opacity = String(c.op);
        el.style.backgroundImage = 'url(' + url + ')';
        el.dataset.drift = String(c.d);
        el.dataset.dur = String(c.dur);
        el.dataset.sp = String(c.sp);
        el.dataset.phase = String(((li * 37 + i * 53) % 100) / 100 * Math.PI * 2);
        el.dataset.layer = name;
        el.dataset.idx = String(i);
        el.setAttribute('aria-hidden', 'true');
        frag.appendChild(el);
      });
      host.appendChild(frag);
    });
  }

  window.Sky = { init: init };
})();
