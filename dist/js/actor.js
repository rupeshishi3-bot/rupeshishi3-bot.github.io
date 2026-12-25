/* ==========================================================================
   actor.js — hand-built inline SVG for the free-falling character.
   viewBox: -180 -430 360 630.  The point (0, 0) sits on the chest, y grows down.
   Returns references so main.js can animate the parachute and body bob.
   ========================================================================== */
(function () {
  'use strict';

  const C = (window.PORTFOLIO && window.PORTFOLIO.character) || {};

  const limb = (d, w, color) => `
    <path d="${d}" fill="none" stroke="${C.outline || '#1b1f2a'}" stroke-width="${w + 9}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // opts: { uid, noChute, viewBox } — uid keeps gradient/clip ids unique when the
  // same character is drawn twice (once in the sky, once on the landing stage).
  function build(svg, opts) {
    if (!svg) return null;
    const o = opts || {};
    const U = o.uid || 'sky';
    const id = (name) => name + '-' + U;
    if (o.viewBox) svg.setAttribute('viewBox', o.viewBox);
    svg.innerHTML = `
      <defs>
        <linearGradient id="${id('g-hoodie')}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#ff8a5c"/>
          <stop offset=".5" stop-color="#ff5a2b"/>
          <stop offset="1" stop-color="#e8431a"/>
        </linearGradient>
        <linearGradient id="${id('g-chute')}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fffdf8"/>
          <stop offset="1" stop-color="#ffe3c4"/>
        </linearGradient>
        <linearGradient id="${id('g-laptop')}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#c3d4ea"/>
          <stop offset="1" stop-color="#8ba2c2"/>
        </linearGradient>
        <clipPath id="${id('chute-clip')}">
          <path d="M-152 -296 C -140 -404 140 -404 152 -296 Q 129 -279 106 -296 Q 83 -277 58 -296 Q 30 -277 0 -296 Q -30 -277 -58 -296 Q -83 -277 -106 -296 Q -129 -279 -152 -296 Z"/>
        </clipPath>
      </defs>

      <!-- ===================== PARACHUTE (scaled in by JS) ===================== -->
      ${o.noChute ? '' : `<g id="chute" class="chute" opacity="0">
        <path d="M-148 -300 L-48 -136 M148 -300 L48 -136 M-58 -292 L-30 -138 M58 -292 L30 -138"
              fill="none" stroke="#e9f1ff" stroke-width="3.2" stroke-linecap="round" opacity=".92"/>
        <path d="M-152 -296 C -140 -404 140 -404 152 -296 Q 129 -279 106 -296 Q 83 -277 58 -296 Q 30 -277 0 -296 Q -30 -277 -58 -296 Q -83 -277 -106 -296 Q -129 -279 -152 -296 Z"
              fill="url(#${id('g-chute')})"/>
        <g clip-path="url(#${id('chute-clip')})" fill="none">
          <path d="M0 -420 C -4 -370 -6 -330 -6 -288" stroke="#ff5a2b" stroke-width="34"/>
          <path d="M-48 -412 C -60 -366 -72 -326 -82 -286" stroke="#ffcf3f" stroke-width="20"/>
          <path d="M48 -412 C 60 -366 72 -326 82 -286" stroke="#ffcf3f" stroke-width="20"/>
          <path d="M-100 -392 C -118 -352 -132 -320 -142 -288" stroke="#5fa8ff" stroke-width="13"/>
          <path d="M100 -392 C 118 -352 132 -320 142 -288" stroke="#5fa8ff" stroke-width="13"/>
        </g>
        <path d="M-152 -296 C -140 -404 140 -404 152 -296 Q 129 -279 106 -296 Q 83 -277 58 -296 Q 30 -277 0 -296 Q -30 -277 -58 -296 Q -83 -277 -106 -296 Q -129 -279 -152 -296 Z"
              fill="none" stroke="#1b1f2a" stroke-width="5.5" stroke-linejoin="round"/>
        <circle cx="0" cy="-410" r="7" fill="#ffcf3f" stroke="#1b1f2a" stroke-width="4"/>
      </g>`}

      <!-- ===================== BODY ===================== -->
      <g id="actorBodyG" class="actor-body-g">
        <!-- backpack behind the torso -->
        <rect x="-62" y="-132" width="124" height="86" rx="26" fill="#162a46" stroke="#1b1f2a" stroke-width="5"/>
        <rect x="-70" y="-96" width="18" height="34" rx="8" fill="#24446e" stroke="#1b1f2a" stroke-width="4"/>

        <!-- legs (thick outlined tubes) -->
        ${limb('M-18 30 C -44 42 -68 58 -72 72 C -78 90 -64 108 -48 140', 36, C.pants || '#2b3242')}
        ${limb('M18 30 C 44 40 66 48 74 62 C 84 82 88 104 94 126', 36, C.pants || '#2b3242')}
        <!-- trouser cuffs -->
        <path d="M-66 128 L-36 118" stroke="#1f2533" stroke-width="8" stroke-linecap="round" opacity=".65"/>
        <path d="M78 114 L106 106" stroke="#1f2533" stroke-width="8" stroke-linecap="round" opacity=".65"/>
        <!-- shoes -->
        <g transform="translate(-50 152) rotate(24)">
          <rect x="-36" y="-16" width="72" height="32" rx="15" fill="#f7f4ee" stroke="#1b1f2a" stroke-width="5"/>
          <path d="M-30 8 H30" stroke="#ff5a2b" stroke-width="5" stroke-linecap="round"/>
          <path d="M-12 -9 V 2 M2 -9 V 2 M16 -9 V 2" stroke="#1b1f2a" stroke-width="3.5" stroke-linecap="round" opacity=".55"/>
        </g>
        <g transform="translate(108 140) rotate(-34)">
          <rect x="-36" y="-16" width="72" height="32" rx="15" fill="#f7f4ee" stroke="#1b1f2a" stroke-width="5"/>
          <path d="M-30 8 H30" stroke="#ff5a2b" stroke-width="5" stroke-linecap="round"/>
          <path d="M-12 -9 V 2 M2 -9 V 2 M16 -9 V 2" stroke="#1b1f2a" stroke-width="3.5" stroke-linecap="round" opacity=".55"/>
        </g>

        <!-- hood behind neck -->
        <ellipse cx="0" cy="-134" rx="44" ry="21" fill="#d8431b" stroke="#1b1f2a" stroke-width="5"/>

        <!-- hoodie torso -->
        <path d="M-48 -128 C -56 -72 -52 -12 -40 34 C -24 50 24 50 40 34 C 52 -12 56 -72 48 -128 C 26 -146 -26 -146 -48 -128 Z"
              fill="url(#g-hoodie-${U})" stroke="#1b1f2a" stroke-width="5.5" stroke-linejoin="round"/>
        <!-- hem -->
        <path d="M-41 28 C -20 42 20 42 41 28" fill="none" stroke="#c93a14" stroke-width="7" stroke-linecap="round" opacity=".7"/>
        <!-- kangaroo pocket -->
        <path d="M-30 2 C -12 12 12 12 30 2 L 34 28 C 14 40 -14 40 -34 28 Z" fill="#e04a20" opacity=".85"/>
        <path d="M-30 2 C -12 12 12 12 30 2" fill="none" stroke="#c93a14" stroke-width="4" stroke-linecap="round" opacity=".8"/>
        <!-- backpack straps -->
        <path d="M-30 -126 C -46 -98 -46 -74 -35 -52 M30 -126 C 46 -98 46 -74 35 -52"
              fill="none" stroke="#162a46" stroke-width="10" stroke-linecap="round"/>
        <path d="M-30 -126 C -46 -98 -46 -74 -35 -52 M30 -126 C 46 -98 46 -74 35 -52"
              fill="none" stroke="#3b5f93" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        <!-- drawstrings -->
        <path d="M-13 -114 V -88 M13 -114 V -88" stroke="#fff6e2" stroke-width="5" stroke-linecap="round"/>
        <circle cx="-13" cy="-85" r="4.5" fill="#fff6e2" stroke="#1b1f2a" stroke-width="3"/>
        <circle cx="13" cy="-85" r="4.5" fill="#fff6e2" stroke="#1b1f2a" stroke-width="3"/>

        <!-- left arm raised, holding the coffee mug -->
        ${limb('M-42 -104 C -70 -116 -92 -130 -92 -136 C -92 -148 -88 -160 -86 -172', 32, '#ff6a3a')}
        <rect x="-104" y="-189" width="34" height="17" rx="8" fill="#d8431b" stroke="#1b1f2a" stroke-width="5" transform="rotate(6 -87 -180)"/>
        <circle cx="-88" cy="-197" r="15" fill="#e8a87c" stroke="#1b1f2a" stroke-width="5"/>
        <!-- mug -->
        <g id="mug">
          <path d="M-64 -232 C -42 -232 -42 -202 -64 -202" fill="none" stroke="#1b1f2a" stroke-width="11" stroke-linecap="round"/>
          <path d="M-64 -231 C -47 -230 -47 -204 -64 -204" fill="none" stroke="#fff6e2" stroke-width="4" stroke-linecap="round"/>
          <rect x="-111" y="-242" width="44" height="48" rx="11" fill="#fff6e2" stroke="#1b1f2a" stroke-width="5.5"/>
          <path d="M-110 -222 H-68" stroke="#ff5a2b" stroke-width="15"/>
          <path d="M-111 -211 C -99 -206 -88 -206 -67 -211" fill="none" stroke="#1b1f2a" stroke-width="4" opacity=".25"/>
          <ellipse cx="-89" cy="-242" rx="22" ry="6.5" fill="#7a4a2b" stroke="#1b1f2a" stroke-width="4.5"/>
          <ellipse cx="-95" cy="-243" rx="8" ry="2" fill="#b07a52" opacity=".8"/>
          <text x="-88" y="-206" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="13" font-weight="700" fill="#1b1f2a">&lt;/&gt;</text>
        </g>
        <!-- steam -->
        <path class="steam" d="M-100 -254 c -7 -9 7 -15 0 -25"/>
        <path class="steam steam--2" d="M-88 -258 c -7 -10 7 -17 0 -28"/>
        <path class="steam steam--3" d="M-76 -254 c -7 -9 7 -15 0 -25"/>

        <!-- right arm, holding the laptop -->
        ${limb('M42 -104 C 66 -100 86 -92 94 -92 C 102 -92 104 -106 100 -120', 32, '#ff6a3a')}
        <circle cx="101" cy="-124" r="15" fill="#e8a87c" stroke="#1b1f2a" stroke-width="5"/>
        <g transform="translate(112 -146) rotate(-9)">
          <path d="M-42 26 L 70 26 L 86 50 L -58 50 Z" fill="#7d93b3" stroke="#1b1f2a" stroke-width="5.5" stroke-linejoin="round"/>
          <rect x="-28" y="-48" width="92" height="66" rx="9" fill="url(#g-laptop-${U})" stroke="#1b1f2a" stroke-width="5.5"/>
          <rect x="-17" y="-37" width="70" height="44" rx="4" fill="#233150" opacity=".92"/>
          <text x="18" y="-9" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="22" font-weight="700" fill="#ffb38f">&lt;/&gt;</text>
          <path d="M48 -38 l8 0 -8 8 0 -8 8 0" fill="#ffcf3f" opacity=".9"/>
          <circle cx="-28" cy="-48" r="4" fill="#ffcf3f" stroke="#1b1f2a" stroke-width="2.5"/>
        </g>
        <rect x="92" y="-134" width="21" height="14" rx="6" fill="#ff6a3a" stroke="#1b1f2a" stroke-width="4.5" transform="rotate(-12 102 -127)"/>

        <!-- neck + head -->
        <rect x="-14" y="-152" width="28" height="24" rx="11" fill="#c9835a" stroke="#1b1f2a" stroke-width="5"/>
        <g transform="translate(0 -196)">
          <circle cx="-43" cy="4" r="10" fill="#e8a87c" stroke="#1b1f2a" stroke-width="5"/>
          <circle cx="43" cy="4" r="10" fill="#e8a87c" stroke="#1b1f2a" stroke-width="5"/>
          <ellipse cx="0" cy="0" rx="43" ry="46" fill="#e8a87c" stroke="#1b1f2a" stroke-width="5.5"/>
          <!-- hair -->
          <path d="M-44 -6 C -50 -42 -26 -60 2 -58 C 32 -58 52 -38 44 -4 C 38 -24 26 -32 9 -32 C -4 -22 -22 -22 -32 -14 C -37 -10 -41 -8 -44 -6 Z"
                fill="#16181d" stroke="#1b1f2a" stroke-width="4" stroke-linejoin="round"/>
          <path d="M-8 -52 C 2 -44 6 -36 6 -30" fill="none" stroke="#3a3f4d" stroke-width="4" stroke-linecap="round" opacity=".9"/>
          <!-- glasses -->
          <circle cx="-17" cy="5" r="13.5" fill="rgba(255,255,255,.2)" stroke="#1b1f2a" stroke-width="4.5"/>
          <circle cx="17" cy="5" r="13.5" fill="rgba(255,255,255,.2)" stroke="#1b1f2a" stroke-width="4.5"/>
          <path d="M-4 4 H4 M-30 2 L-42 0 M30 2 L42 0" fill="none" stroke="#1b1f2a" stroke-width="4.5" stroke-linecap="round"/>
          <g class="eye"><ellipse cx="-17" cy="5" rx="4" ry="5.5" fill="#14161a"/></g>
          <g class="eye"><ellipse cx="17" cy="5" rx="4" ry="5.5" fill="#14161a"/></g>
          <circle cx="-25" cy="2" r="1.8" fill="#fff"/><circle cx="9" cy="2" r="1.8" fill="#fff"/>
          <!-- brows -->
          <path d="M-29 -14 q 11 -6 22 -1 M8 -15 q 11 -5 21 1" fill="none" stroke="#16181d" stroke-width="4" stroke-linecap="round"/>
          <!-- cheeks, nose, smile -->
          <ellipse cx="-30" cy="22" rx="7" ry="4.5" fill="#f08a6c" opacity=".55"/>
          <ellipse cx="30" cy="22" rx="7" ry="4.5" fill="#f08a6c" opacity=".55"/>
          <path d="M-3 15 q 3 4 0 6" fill="none" stroke="#c9835a" stroke-width="4" stroke-linecap="round"/>
          <path d="M-11 27 Q 0 37 12 26" fill="none" stroke="#1b1f2a" stroke-width="4.5" stroke-linecap="round"/>
        </g>
      </g>
    `;
    return {
      chute: svg.querySelector('.chute'),
      body: svg.querySelector('.actor-body-g')
    };
  }

  window.ActorArt = { build: build };
})();
