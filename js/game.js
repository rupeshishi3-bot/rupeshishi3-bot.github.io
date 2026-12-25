/* ==========================================================================
   game.js — the ground-level endless runner drawn on <canvas>.
   Jump bugs, coffee cups and cacti. Starts as a self-playing attract demo;
   the first Space / tap / Jump press hands control to the visitor.
   ========================================================================== */
(function () {
  'use strict';

  const canvas = document.getElementById('gameCanvas');
  const wrap = document.getElementById('game');
  const hintEl = document.getElementById('gameHint');
  const scoreEl = document.getElementById('gameScore');
  const bestEl = document.getElementById('gameBest');
  const jumpBtn = document.getElementById('gameJump');
  if (!canvas || !wrap || !canvas.getContext) return;

  const ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;
  const CFG = window.PORTFOLIO || {};
  const KEY = CFG.gameKey || 'rupesh_portfolio_runner_best_v1';
  const GRAV = 1800;
  const JUMP_V = 530;

  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  // ------------------------------------------------------------------ sprites
  const PAL = {
    H: '#1b1f2a', S: '#e8a87c', E: '#14161a', O: '#ff5a2b', P: '#2b3242', W: '#f7f4ee', M: '#fff6e2', Y: '#ffcf3f'
  };
  const RUN_A = [
    '....HHHH....',
    '...HHHHHH...',
    '...HSSSSH...',
    '...SSESES...',
    '...SSSSSS...',
    '..OHHHHHHO..',
    '.OOHHHHHHOO.',
    '.SOOHHHHOOS.',
    '...HHHHHH...',
    '...HHHHHH...',
    '...PPPPPP...',
    '...PPPPPP...',
    '...PP..PP...',
    '...PP..PP...',
    '..WW....WW..',
    '..WW....WW..'
  ];
  const RUN_B = [
    '....HHHH....',
    '...HHHHHH...',
    '...HSSSSH...',
    '...SSESES...',
    '...SSSSSS...',
    '..OHHHHHHO..',
    '.OOHHHHHHOO.',
    '.SOOHHHHOOS.',
    '...HHHHHH...',
    '...HHHHHH...',
    '...PPPPPP...',
    '...PPPPPP...',
    '..PPP..PPP..',
    '..PPP..PPP..',
    '.WWW....WWW.',
    'WW......WW..'
  ];
  const JUMP = [
    '....HHHH....',
    '...HHHHHH...',
    '...HSSSSH...',
    '...SSESES...',
    '...SSSSSS...',
    '.OHHHHHHHHO.',
    '.OHHHHHHHHO.',
    '..OHHHHHHO..',
    '...HHHHHH...',
    '...HHHHHH...',
    '...PPPPPP...',
    '..PPP..PPP..',
    '..PP....PP..',
    '.PP......PP.',
    '.WW......WW.',
    'WW........WW'
  ];

  const G = {
    W: 640, H: 260, dpr: 1, px: 4, groundY: 200, cx: 80,
    t: 0, active: false, mode: 'demo', speed: 170, score: 0, best: 0,
    worldX: 0, spawnDist: 220, obstacles: [], particles: [],
    crashAt: 0, crashRot: 0, shake: 0, lastScoreShown: -1, lastBestShown: -1,
    player: { y: 0, vy: 0, onGround: true }
  };

  try { G.best = Math.max(0, parseInt(localStorage.getItem(KEY), 10) || 0); } catch (e) { G.best = 0; }

  // ------------------------------------------------------------------ helpers
  function roundRect(x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }

  function setScore(n) {
    G.score = n;
    if (n !== G.lastScoreShown) { G.lastScoreShown = n; if (scoreEl) scoreEl.textContent = String(n); }
  }
  function setBest(n) {
    if (n !== G.lastBestShown) { G.lastBestShown = n; if (bestEl) bestEl.textContent = 'Best ' + n; }
  }
  function setHint(text, visible) {
    if (hintEl && hintEl.textContent !== text) hintEl.textContent = text;
    wrap.classList.toggle('is-hint-hidden', !visible);
  }

  // ------------------------------------------------------------------ game flow
  function resetRun(mode, speed) {
    G.mode = mode;
    G.speed = speed;
    G.worldX = 0;
    G.obstacles.length = 0;
    G.particles.length = 0;
    G.spawnDist = mode === 'demo' ? 230 : 320;
    G.player.y = 0; G.player.vy = 0; G.player.onGround = true;
    G.crashRot = 0; G.shake = 0; G.crashAt = 0;
    setScore(0);
    setBest(G.best);
    wrap.classList.toggle('is-playing', mode === 'play');
    wrap.classList.remove('is-crashed');
    if (mode === 'demo') setHint('Press Space or Tap to Play', true);
    else setHint('Space or Tap to Jump', true);
  }

  function startPlay() {
    resetRun('play', 250);
  }

  function crash() {
    if (G.mode !== 'play') return;
    G.mode = 'crash';
    G.crashAt = G.t;
    G.shake = 0.28;
    G.player.vy = 260;
    G.player.onGround = false;
    wrap.classList.remove('is-playing');
    wrap.classList.add('is-crashed');
    setHint('Crash! Press Space or Tap to Retry', true);
    // little burst of dust pixels
    for (let i = 0; i < 10; i++) {
      G.particles.push({
        x: G.cx + rand(-8, 12), y: G.groundY - 6, vx: rand(-90, 90), vy: rand(-170, -40),
        life: rand(0.35, 0.6), max: 0.6, c: i % 2 ? '#ffcf3f' : '#fff6e2', s: rand(2, 4)
      });
    }
  }

  function jump() {
    const p = G.player;
    if (p.onGround) {
      p.vy = JUMP_V;
      p.onGround = false;
    }
  }

  function press() {
    if (G.mode === 'demo') { startPlay(); jump(); }
    else if (G.mode === 'play') { jump(); }
    else if (G.mode === 'crash') {
      if (G.t - G.crashAt > 0.32) { startPlay(); jump(); }
    }
    setHint(hintEl ? hintEl.textContent : '', G.mode === 'play' ? G.score < 2 : true);
  }

  // ------------------------------------------------------------------ update
  function spawnObstacle() {
    const r = Math.random();
    let o;
    if (r < 0.34) o = { type: 'bug', w: 36, h: 24 };
    else if (r < 0.67) o = { type: 'cup', w: 28, h: 38 };
    else o = { type: 'cactus', w: 30, h: 46 };
    o.x = G.W + 24;
    o.passed = false;
    o.autoJump = false;
    o.seed = Math.random();
    G.obstacles.push(o);
    G.spawnDist = Math.max(215, G.speed * rand(0.88, 1.52));
  }

  function update(dt) {
    const p = G.player;
    G.t += dt;

    // mode transitions
    if (G.mode === 'crash') {
      G.speed = Math.max(0, G.speed - 1500 * dt);
      if (G.t - G.crashAt > 2.6) resetRun('demo', 170);
    } else if (G.mode === 'play') {
      const target = 250 + Math.min(270, G.score * 11);
      G.speed += (target - G.speed) * Math.min(1, dt * 1.6);
    }

    G.speed += 0; // (kept explicit: speed is always driven above)
    const step = G.speed * dt;
    G.worldX += step;
    if (G.shake > 0) G.shake = Math.max(0, G.shake - dt);

    // player physics
    if (!p.onGround) {
      p.vy -= GRAV * dt;
      p.y += p.vy * dt;
      if (p.y <= 0) {
        p.y = 0; p.vy = 0; p.onGround = true;
        if (G.mode === 'crash') G.crashRot = 0;
        // landing dust
        for (let i = 0; i < 4; i++) {
          G.particles.push({
            x: G.cx + rand(-10, 10), y: G.groundY - 2, vx: rand(-50, 50), vy: rand(-70, -20),
            life: rand(0.2, 0.35), max: 0.35, c: 'rgba(255,226,176,.7)', s: rand(1.5, 3)
          });
        }
      }
    }

    // spawn
    if (G.mode !== 'crash') {
      G.spawnDist -= step;
      if (G.spawnDist <= 0) spawnObstacle();
    }

    // obstacles
    const pl = G.cx - 4.2 * G.px, pr = G.cx + 4.2 * G.px;
    const feet = G.groundY - p.y;
    for (let i = G.obstacles.length - 1; i >= 0; i--) {
      const o = G.obstacles[i];
      o.x -= step;
      if (o.x + o.w < -40) { G.obstacles.splice(i, 1); continue; }

      if (G.mode === 'demo' && !o.autoJump) {
        const dx = o.x - (pr + 4);
        if (dx <= G.speed * 0.245 && dx > -6) { o.autoJump = true; jump(); }
      }

      // scoring / pass detection
      if (!o.passed && o.x + o.w < G.cx - 4 * G.px) {
        o.passed = true;
        if (G.mode === 'play') {
          setScore(G.score + 1);
          if (G.score > G.best) {
            G.best = G.score;
            setBest(G.best);
            try { localStorage.setItem(KEY, String(G.best)); } catch (e) { /* private mode */ }
          }
          if (G.score >= 2) setHint(hintEl ? hintEl.textContent : '', false);
        }
      }

      // collision (play mode only)
      if (G.mode === 'play') {
        const ol = o.x + 4, or = o.x + o.w - 4, ot = G.groundY - o.h + 3;
        if (pr > ol && pl < or && feet > ot + 2 && feet - 8 < G.groundY) {
          // feet (groundY - y) must be below obstacle top -> y < h - slight tolerance
          crash();
        }
      }
    }

    // particles
    for (let i = G.particles.length - 1; i >= 0; i--) {
      const q = G.particles[i];
      q.life -= dt;
      if (q.life <= 0) { G.particles.splice(i, 1); continue; }
      q.vy += 620 * dt;
      q.x += q.vx * dt + step * 0.6;
      q.y += q.vy * dt;
    }

    // crash tumble
    if (G.mode === 'crash') {
      G.crashRot = Math.min(1, (G.t - G.crashAt) / 0.35);
    }
  }

  // ------------------------------------------------------------------ drawing
  function drawSky() {
    const W = G.W, H = G.H, gcol = G.groundY;
    const sky = ctx.createLinearGradient(0, 0, 0, gcol);
    sky.addColorStop(0, '#27356f');
    sky.addColorStop(0.36, '#6f4a8f');
    sky.addColorStop(0.64, '#d8607a');
    sky.addColorStop(0.86, '#ff9e66');
    sky.addColorStop(1, '#ffd9a3');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, gcol + 1);

    // sun + halo
    const sx = W * 0.72, sy = gcol - 34, sr = Math.max(26, H * 0.13);
    const halo = ctx.createRadialGradient(sx, sy, sr * 0.4, sx, sy, sr * 4.2);
    halo.addColorStop(0, 'rgba(255,232,180,.62)');
    halo.addColorStop(0.35, 'rgba(255,170,110,.26)');
    halo.addColorStop(1, 'rgba(255,150,100,0)');
    ctx.fillStyle = halo;
    ctx.fillRect(sx - sr * 4.2, Math.max(0, sy - sr * 4.2), sr * 8.4, sr * 4.2 + sy);
    ctx.fillStyle = '#ffe9bd';
    ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.4)';
    ctx.beginPath(); ctx.arc(sx - sr * 0.28, sy - sr * 0.28, sr * 0.55, 0, Math.PI * 2); ctx.fill();

    // drifting soft clouds
    for (let i = 0; i < 3; i++) {
      const span = W + 220;
      const x = ((G.t * (7 + i * 2.5) + i * 240) % span) - 110;
      const y = 26 + i * 26 + Math.sin(G.t * 0.3 + i) * 4;
      const cw = 72 + i * 22;
      const cg = ctx.createRadialGradient(x, y, 4, x, y, cw);
      cg.addColorStop(0, 'rgba(255,238,230,.22)');
      cg.addColorStop(1, 'rgba(255,238,230,0)');
      ctx.fillStyle = cg;
      ctx.save(); ctx.translate(x, y); ctx.scale(1, 0.36); ctx.translate(-x, -y);
      ctx.beginPath(); ctx.arc(x, y, cw, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }

    // far skyline silhouette (slow parallax)
    const base = gcol + 1;
    ctx.fillStyle = 'rgba(52,34,92,.5)';
    const off1 = (G.worldX * 0.12) % 64;
    for (let i = -1; i < W / 64 + 2; i++) {
      const bx = i * 64 - off1;
      const k = Math.abs(Math.sin(i * 12.9898 + 4.1) * 43758.5453) % 1;
      const bh = 18 + k * 46;
      ctx.fillRect(bx, base - bh, 46, bh);
      ctx.fillRect(bx + 12, base - bh - 8, 18, 8);
    }
    ctx.fillStyle = 'rgba(34,24,68,.62)';
    const off2 = (G.worldX * 0.26) % 92;
    for (let i = -1; i < W / 92 + 2; i++) {
      const bx = i * 92 - off2 + 30;
      const k = Math.abs(Math.sin(i * 7.31 + 1.7) * 1375.3) % 1;
      const bh = 8 + k * 26;
      ctx.beginPath();
      ctx.moveTo(bx - 30, base);
      ctx.quadraticCurveTo(bx + 20, base - bh - 16, bx + 80, base);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawGround() {
    const W = G.W, H = G.H, gy = G.groundY;
    const g = ctx.createLinearGradient(0, gy, 0, H);
    g.addColorStop(0, '#262b45');
    g.addColorStop(1, '#12141f');
    ctx.fillStyle = g;
    ctx.fillRect(0, gy, W, H - gy);

    // horizon edge + lane dashes
    ctx.fillStyle = '#ffe4b5';
    ctx.fillRect(0, gy, W, 2.5);
    ctx.fillStyle = 'rgba(255,207,63,.82)';
    const dashY = gy + Math.min(18, (H - gy) * 0.36);
    const off = G.worldX % 68;
    for (let x = -off - 68; x < W + 68; x += 68) ctx.fillRect(x, dashY, 30, 4);

    // pebbles / road speckles
    ctx.fillStyle = 'rgba(255,255,255,.1)';
    const offP = (G.worldX * 1.05) % 150;
    for (let i = 0; i < 12; i++) {
      const x = ((i * 137.5 + 40 - offP) % (W + 40) + (W + 40)) % (W + 40) - 20;
      const y = gy + 8 + ((i * 53) % Math.max(10, H - gy - 14));
      ctx.fillRect(x, y, 2 + (i % 3), 1.5);
    }
  }

  function drawBug(o) {
    const x = o.x, gy = G.groundY, w = o.w, h = o.h;
    const wob = Math.sin(G.t * 16 + o.seed * 6) * 1.2;
    ctx.save();
    ctx.translate(x, gy);
    // legs
    ctx.strokeStyle = '#20143a';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const lx = 10 + i * 7;
      ctx.beginPath();
      ctx.moveTo(lx, -9);
      ctx.lineTo(lx - 4 + wob * (i - 1), -1);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(lx + 2, -9);
      ctx.lineTo(lx + 6, -1);
      ctx.stroke();
    }
    // shell
    ctx.fillStyle = '#4b2e83';
    ctx.strokeStyle = '#1b1233';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.ellipse(w / 2, -13, w * 0.42, h * 0.48, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // spots
    ctx.fillStyle = '#ff5a2b';
    ctx.beginPath(); ctx.arc(w * 0.36, -16, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w * 0.62, -11, 2.8, 0, Math.PI * 2); ctx.fill();
    // head
    ctx.fillStyle = '#2b1a4f';
    ctx.beginPath(); ctx.arc(w - 3, -12, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(w - 1, -14, 2.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#14161a';
    ctx.beginPath(); ctx.arc(w, -14, 1.2, 0, Math.PI * 2); ctx.fill();
    // antennae
    ctx.strokeStyle = '#20143a'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(w - 4, -19); ctx.quadraticCurveTo(w - 2, -28, w + 4, -29); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w - 8, -17); ctx.quadraticCurveTo(w - 8, -26, w - 2, -30); ctx.stroke();
    ctx.restore();
  }

  function drawCup(o) {
    const x = o.x, gy = G.groundY, w = o.w, h = o.h;
    ctx.save();
    // steam
    ctx.strokeStyle = 'rgba(255,255,255,.62)';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const sx = x + 9 + i * 9;
      const off = Math.sin(G.t * 5 + i * 1.8 + o.seed * 4) * 3;
      ctx.beginPath();
      ctx.moveTo(sx, gy - h - 4);
      ctx.quadraticCurveTo(sx - 5 + off, gy - h - 11, sx + off, gy - h - 18);
      ctx.stroke();
    }
    // body (tapered cup)
    ctx.fillStyle = '#fff6e2';
    ctx.strokeStyle = '#2a1c16';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(x + 4, gy - h + 8);
    ctx.lineTo(x + w - 4, gy - h + 8);
    ctx.lineTo(x + w - 7, gy - 2);
    ctx.quadraticCurveTo(x + w / 2, gy + 2, x + 7, gy - 2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // sleeve
    ctx.fillStyle = '#ff5a2b';
    ctx.beginPath();
    ctx.moveTo(x + 5.4, gy - h + 18);
    ctx.lineTo(x + w - 5.4, gy - h + 18);
    ctx.lineTo(x + w - 6.4, gy - h + 29);
    ctx.lineTo(x + 6.4, gy - h + 29);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#fff6e2';
    ctx.beginPath(); ctx.arc(x + w / 2, gy - h + 23.5, 2.6, 0, Math.PI * 2); ctx.fill();
    // lid
    ctx.fillStyle = '#3b2a22';
    roundRect(x + 1, gy - h, w - 2, 9, 3.5);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#3b2a22';
    roundRect(x + w * 0.32, gy - h - 4, w * 0.36, 6, 2.5);
    ctx.fill();
    ctx.restore();
  }

  function drawCactus(o) {
    const x = o.x, gy = G.groundY, w = o.w, h = o.h;
    ctx.save();
    ctx.fillStyle = '#2fa868';
    ctx.strokeStyle = '#0e3323';
    ctx.lineWidth = 3.5;
    ctx.lineJoin = 'round';
    // left arm
    roundRect(x + 1, gy - h * 0.62, 8, h * 0.34, 4);
    ctx.fill(); ctx.stroke();
    roundRect(x + 1, gy - h * 0.62, 16, 8, 4);
    ctx.fill(); ctx.stroke();
    // right arm
    roundRect(x + w - 8, gy - h * 0.76, 8, h * 0.4, 4);
    ctx.fill(); ctx.stroke();
    roundRect(x + w - 17, gy - h * 0.76, 17, 8, 4);
    ctx.fill(); ctx.stroke();
    // trunk
    roundRect(x + w * 0.26, gy - h, w * 0.48, h, w * 0.24);
    ctx.fill(); ctx.stroke();
    // ribs + spikes
    ctx.strokeStyle = 'rgba(14,51,35,.5)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(x + w * 0.5, gy - h + 8); ctx.lineTo(x + w * 0.5, gy - 8); ctx.stroke();
    ctx.strokeStyle = '#eafff2';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const sy = gy - h + 9 + i * 9;
      ctx.beginPath(); ctx.moveTo(x + w * 0.26 + 1, sy); ctx.lineTo(x + w * 0.26 - 4, sy - 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(x + w * 0.74 - 1, sy + 3); ctx.lineTo(x + w * 0.74 + 4, sy + 1); ctx.stroke();
    }
    // flower
    ctx.fillStyle = '#ff8fb0';
    ctx.strokeStyle = '#0e3323';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x + w * 0.5, gy - h - 2, 4.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffe37a';
    ctx.beginPath(); ctx.arc(x + w * 0.5, gy - h - 2, 1.7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawPlayer() {
    const px = G.px, p = G.player, groundY = G.groundY;
    const H = 16 * px, Wd = 12 * px;
    const x = G.cx - Wd / 2;
    const feetY = groundY - p.y;

    // shadow
    const shrink = clamp(1 - p.y / 120, 0.35, 1);
    ctx.fillStyle = 'rgba(6,8,20,' + (0.34 * shrink) + ')';
    ctx.beginPath();
    ctx.ellipse(G.cx, groundY + 4, (Wd * 0.44) * shrink, 5.5 * shrink, 0, 0, Math.PI * 2);
    ctx.fill();

    let sprite = JUMP;
    if (p.onGround && G.mode !== 'crash') {
      sprite = (Math.floor(G.t * 11) % 2 === 0) ? RUN_A : RUN_B;
      if (G.speed < 20 && G.mode === 'demo') sprite = RUN_A;
    } else if (p.onGround && G.mode === 'crash') {
      sprite = RUN_A;
    }

    ctx.save();
    if (G.mode === 'crash') {
      const ang = G.crashRot * -0.95;
      ctx.translate(G.cx, feetY);
      ctx.rotate(ang);
      ctx.translate(-G.cx, -feetY);
    } else if (!p.onGround && G.mode === 'play') {
      ctx.translate(G.cx, feetY);
      ctx.rotate(clamp(p.vy / JUMP_V, -1, 1) * 0.09);
      ctx.translate(-G.cx, -feetY);
    }

    const topY = feetY - H;
    for (let r = 0; r < sprite.length; r++) {
      const row = sprite[r];
      for (let c = 0; c < row.length; c++) {
        const ch = row.charAt(c);
        if (ch === '.') continue;
        ctx.fillStyle = PAL[ch] || '#fff';
        ctx.fillRect(x + c * px, topY + r * px, px + 0.6, px + 0.6);
      }
    }
    // tiny pixel coffee mug in the trailing hand
    ctx.fillStyle = PAL.M;
    ctx.fillRect(x + 10 * px, topY + 5.2 * px, 2 * px, 2.4 * px);
    ctx.fillStyle = PAL.O;
    ctx.fillRect(x + 10 * px, topY + 6.2 * px, 2 * px, 0.6 * px);
    ctx.restore();
  }

  function draw() {
    const W = G.W, H = G.H, gy = G.groundY;
    ctx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);

    ctx.save();
    if (G.shake > 0) {
      const k = G.shake * 14;
      ctx.translate(Math.sin(G.t * 90) * k, Math.cos(G.t * 70) * k * 0.6);
    }

    drawSky();
    drawGround();

    // obstacles
    for (let i = 0; i < G.obstacles.length; i++) {
      const o = G.obstacles[i];
      if (o.x > W + 60 || o.x + o.w < -40) continue;
      if (o.type === 'bug') drawBug(o);
      else if (o.type === 'cup') drawCup(o);
      else drawCactus(o);
    }

    drawPlayer();

    // particles
    for (let i = 0; i < G.particles.length; i++) {
      const q = G.particles[i];
      ctx.globalAlpha = clamp(q.life / q.max, 0, 1);
      ctx.fillStyle = q.c;
      ctx.fillRect(q.x, q.y, q.s, q.s);
    }
    ctx.globalAlpha = 1;

    // vignette
    const vg = ctx.createLinearGradient(0, H - 34, 0, H);
    vg.addColorStop(0, 'rgba(6,8,18,0)');
    vg.addColorStop(1, 'rgba(6,8,18,.55)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, H - 34, W, 34);

    ctx.restore();
  }

  // ------------------------------------------------------------------ sizing / loop
  function resize() {
    const rect = wrap.getBoundingClientRect();
    const W = Math.max(280, Math.round(rect.width));
    const H = Math.max(170, Math.round(rect.height));
    G.dpr = Math.min(2, window.devicePixelRatio || 1);
    G.W = W; G.H = H;
    canvas.width = Math.round(W * G.dpr);
    canvas.height = Math.round(H * G.dpr);
    G.groundY = H - Math.round(clamp(H * 0.21, 42, 58));
    G.px = W < 420 ? 3 : Math.max(3, Math.min(5, Math.round(H / 60)));
    G.cx = Math.round(clamp(W * 0.14, 56, 150));
    if (G.obstacles.length === 0) draw();
  }

  let rafId = 0, last = 0;
  function loop(now) {
    rafId = requestAnimationFrame(loop);
    if (!G.active) { last = now; return; }
    if (!last) last = now;
    const dt = Math.min(0.034, (now - last) / 1000);
    last = now;
    update(dt);
    draw();
  }

  // ------------------------------------------------------------------ input
  function onKey(e) {
    if (e.code !== 'Space' && e.code !== 'ArrowUp' && e.code !== 'KeyW') return;
    if (!G.active || e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target;
    if (t && t.closest) {
      if (t.closest('input, textarea, select')) return;
      if (t.closest('a')) return;
      const btn = t.closest('button');
      if (btn && btn.id !== 'gameJump') return;
    }
    e.preventDefault();
    press();
  }

  canvas.addEventListener('pointerdown', (e) => { e.preventDefault(); press(); });
  if (jumpBtn) {
    jumpBtn.addEventListener('click', (e) => { e.preventDefault(); press(); });
  }
  window.addEventListener('keydown', onKey);

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        G.active = en.isIntersecting;
        if (G.active) last = 0;
      });
    }, { threshold: 0.12 });
    io.observe(wrap);
  } else {
    G.active = true;
  }

  document.addEventListener('visibilitychange', () => { last = 0; });

  resetRun('demo', 170);
  resize();
  if (!rafId) rafId = requestAnimationFrame(loop);

  window.Game = { resize: resize, press: press, state: G };
})();
