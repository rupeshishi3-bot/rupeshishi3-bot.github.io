/* ==========================================================================
   actor.js — hand-built inline SVG for the compact developer-skydiver.
   viewBox: -58 -70 116 132.  The point (0, 0) sits on the chest, y grows down.
   Shared by the fixed flying character, the landing stage and the ground
   runner so every hand-off shows the exact same illustration.
   ========================================================================== */
(function () {
  'use strict';

  const C = (window.PORTFOLIO && window.PORTFOLIO.character) || {};
  const OUT = C.outline || '#1b1f2a';

  const limb = (d, w, color) => `
    <path d="${d}" fill="none" stroke="${OUT}" stroke-width="${w + 4.4}" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

  // opts: { uid, noChute, viewBox } — uid keeps gradient/clip ids unique when the
  // same character is drawn in several places.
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
        <linearGradient id="${id('g-mug')}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fffdf6"/>
          <stop offset="1" stop-color="#ffe9cf"/>
        </linearGradient>
        <clipPath id="${id('chute-clip')}">
          <path d="M-60 -86 C -58 -126 58 -126 60 -86 Q 50 -77 39 -86 Q 29 -76 18 -86 Q 9 -78 0 -86 Q -9 -78 -18 -86 Q -29 -76 -39 -86 Q -50 -77 -60 -86 Z"/>
        </clipPath>
      </defs>

      <!-- ===================== PARACHUTE (scaled in by JS) ===================== -->
      ${o.noChute ? '' : `<g class="chute" opacity="0">
        <path d="M-10 -45 L-56 -86 M10 -45 L56 -86 M-10 -45 L-24 -89 M10 -45 L24 -89"
              fill="none" stroke="#eaf4ff" stroke-width="1.9" stroke-linecap="round" opacity=".95"/>
        <path d="M-60 -86 C -58 -126 58 -126 60 -86 Q 50 -77 39 -86 Q 29 -76 18 -86 Q 9 -78 0 -86 Q -9 -78 -18 -86 Q -29 -76 -39 -86 Q -50 -77 -60 -86 Z"
              fill="url(#${id('g-chute')})"/>
        <g clip-path="url(#${id('chute-clip')})" fill="none">
          <path d="M0 -128 C -1 -110 -1 -97 0 -84" stroke="#ff5a2b" stroke-width="11"/>
          <path d="M-24 -124 C -27 -110 -30 -97 -33 -84" stroke="#ffcf3f" stroke-width="7"/>
          <path d="M24 -124 C 27 -110 30 -97 33 -84" stroke="#ffcf3f" stroke-width="7"/>
          <path d="M-44 -112 C -48 -101 -51 -94 -54 -85" stroke="#5fa8ff" stroke-width="5"/>
          <path d="M44 -112 C 48 -101 51 -94 54 -85" stroke="#5fa8ff" stroke-width="5"/>
        </g>
        <path d="M-60 -86 C -58 -126 58 -126 60 -86 Q 50 -77 39 -86 Q 29 -76 18 -86 Q 9 -78 0 -86 Q -9 -78 -18 -86 Q -29 -76 -39 -86 Q -50 -77 -60 -86 Z"
              fill="none" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        <circle cx="0" cy="-123" r="2.8" fill="#ffcf3f" stroke="${OUT}" stroke-width="2"/>
      </g>`}

      <!-- ===================== CHARACTER ===================== -->
      <g class="actor-body-g">
        <!-- backpack behind the torso -->
        <rect x="-23" y="-19" width="46" height="45" rx="13" fill="${C.pack || '#162a46'}" stroke="${OUT}" stroke-width="3.2"/>
        <path d="M-8 -19 C -8 -26 8 -26 8 -19" fill="none" stroke="${OUT}" stroke-width="3.2" stroke-linecap="round"/>
        <rect x="-28" y="1" width="10" height="19" rx="4" fill="${C.packLight || '#24446e'}" stroke="${OUT}" stroke-width="2.6"/>
        <path d="M-22 -8 H22" stroke="#3b5f93" stroke-width="2" stroke-linecap="round" opacity=".7"/>

        <!-- flowing scarf tails, behind the body -->
        <g class="scarf">
          <path class="scarf-tail scarf-tail--1" d="M-8 -35 C -20 -39 -31 -47 -48 -45 C -43 -40 -41 -35 -46 -28 C -34 -32 -21 -31 -9 -29 Z"
                fill="#ffcf3f" stroke="${OUT}" stroke-width="2.7" stroke-linejoin="round"/>
          <path class="scarf-tail scarf-tail--2" d="M-8 -31 C -21 -27 -33 -19 -46 -19 C -40 -14 -38 -9 -42 -3 C -30 -10 -18 -19 -6 -27 Z"
                fill="#ffb21f" stroke="${OUT}" stroke-width="2.6" stroke-linejoin="round"/>
          <path d="M-34 -42 C -38 -39 -39 -35 -42 -32" fill="none" stroke="#fff3c9" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
        </g>

        <!-- legs + sneakers -->
        <g class="leg leg--l">
          ${limb('M-9 22 C -13 32 -16 40 -17 48', 10.5, C.pants || '#2b3242')}
          <path d="M-21 45 L-13 45" stroke="${C.pantsShade || '#1f2533'}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
          <g transform="translate(-16 54) rotate(7)">
            <rect x="-12" y="-6.5" width="24" height="13" rx="5.5" fill="${C.shoes || '#f7f4ee'}" stroke="${OUT}" stroke-width="2.8"/>
            <path d="M-10 3.4 H10" stroke="#ff5a2b" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M-4 -3.5 V 1 M1 -3.5 V 1 M6 -3.5 V 1" stroke="${OUT}" stroke-width="1.7" stroke-linecap="round" opacity=".5"/>
          </g>
        </g>
        <g class="leg leg--r">
          ${limb('M9 22 C 13 31 17 39 20 47', 10.5, C.pants || '#2b3242')}
          <path d="M16 44 L24 43" stroke="${C.pantsShade || '#1f2533'}" stroke-width="3" stroke-linecap="round" opacity=".6"/>
          <g transform="translate(21 53) rotate(-8)">
            <rect x="-12" y="-6.5" width="24" height="13" rx="5.5" fill="${C.shoes || '#f7f4ee'}" stroke="${OUT}" stroke-width="2.8"/>
            <path d="M-10 3.4 H10" stroke="#ff5a2b" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M-4 -3.5 V 1 M1 -3.5 V 1 M6 -3.5 V 1" stroke="${OUT}" stroke-width="1.7" stroke-linecap="round" opacity=".5"/>
          </g>
        </g>

        <!-- hoodie -->
        <ellipse cx="0" cy="-26" rx="14" ry="6.5" fill="${C.hoodieShade || '#d8431b'}" stroke="${OUT}" stroke-width="2.8"/>
        <path d="M-16 -24 C -20 -10 -19 8 -14 26 C -5 31 5 31 14 26 C 19 8 20 -10 16 -24 C 9 -29 -9 -29 -16 -24 Z"
              fill="url(#${id('g-hoodie')})" stroke="${OUT}" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M-14.5 24 C -5 29 5 29 14.5 24" fill="none" stroke="#c93a14" stroke-width="3" stroke-linecap="round" opacity=".7"/>
        <path d="M-10 6 C -4 9 4 9 10 6 L 11 22 C 4 26 -4 26 -11 22 Z" fill="#e04a20" opacity=".85"/>
        <path d="M0 -22 V 25" stroke="#c93a14" stroke-width="1.5" opacity=".55"/>
        <!-- backpack straps -->
        <path d="M-11 -24 C -18 -12 -17 0 -12 10 M11 -24 C 18 -12 17 0 12 10"
              fill="none" stroke="${C.strap || '#0f1c2e'}" stroke-width="4.6" stroke-linecap="round"/>
        <path d="M-11 -24 C -18 -12 -17 0 -12 10 M11 -24 C 18 -12 17 0 12 10"
              fill="none" stroke="#3b5f93" stroke-width="1.3" stroke-linecap="round" opacity=".75"/>
        <!-- drawstrings -->
        <path d="M-5 -24 V -12 M5 -24 V -12" stroke="#fff6e2" stroke-width="2.2" stroke-linecap="round"/>
        <circle cx="-5" cy="-10.5" r="2" fill="#fff6e2" stroke="${OUT}" stroke-width="1.4"/>
        <circle cx="5" cy="-10.5" r="2" fill="#fff6e2" stroke="${OUT}" stroke-width="1.4"/>

        <!-- scarf wrapped around the neck -->
        <path d="M-14 -35 C -7 -30 7 -30 14 -35 L 15 -28 C 7 -23 -7 -23 -15 -28 Z"
              fill="#ffcf3f" stroke="${OUT}" stroke-width="2.7" stroke-linejoin="round"/>
        <circle cx="-10" cy="-29" r="3.6" fill="#ffb21f" stroke="${OUT}" stroke-width="2.2"/>

        <!-- left arm raised, holding the coffee mug securely -->
        <g class="arm arm--mug">
          ${limb('M-13 -18 C -22 -22 -27 -28 -30 -38', 9.5, '#ff6a3a')}
          <rect x="-35" y="-39.5" width="10" height="5" rx="2.4" fill="${C.hoodieShade || '#d8431b'}" stroke="${OUT}" stroke-width="2" transform="rotate(-14 -30 -37)"/>
          <circle cx="-31.5" cy="-42" r="5.2" fill="${C.skin || '#e8a87c'}" stroke="${OUT}" stroke-width="2.6"/>
          <!-- mug -->
          <g class="mug">
            <path d="M-38 -50 C -47 -50 -47 -41 -38 -41" fill="none" stroke="${OUT}" stroke-width="4.6" stroke-linecap="round"/>
            <path d="M-38 -50 C -44 -50 -44 -41 -38 -41" fill="none" stroke="#fff6e2" stroke-width="1.8" stroke-linecap="round"/>
            <rect x="-44" y="-58" width="21" height="21" rx="5" fill="url(#${id('g-mug')})" stroke="${OUT}" stroke-width="2.9"/>
            <path d="M-43.5 -51 H-23.5" stroke="#ff5a2b" stroke-width="5"/>
            <text x="-33.5" y="-42.8" text-anchor="middle" font-family="JetBrains Mono, ui-monospace, monospace" font-size="5.4" font-weight="700" fill="${OUT}">&lt;/&gt;</text>
            <ellipse cx="-33.5" cy="-58" rx="10" ry="2.8" fill="${C.coffee || '#7a4a2b'}" stroke="${OUT}" stroke-width="2.2"/>
            <ellipse cx="-36" cy="-58.4" rx="3.6" ry=".8" fill="#b07a52" opacity=".8"/>
          </g>
          <!-- steam -->
          <path class="steam" d="M-39 -63 c -2.4 -3 2.4 -5 0 -8.4"/>
          <path class="steam steam--2" d="M-33.5 -65 c -2.4 -3.2 2.4 -5.4 0 -9"/>
          <path class="steam steam--3" d="M-28 -63 c -2.4 -3 2.4 -5 0 -8.4"/>
        </g>

        <!-- right arm stretched out for balance -->
        <g class="arm arm--free">
          ${limb('M13 -18 C 23 -20 30 -14 36 -17', 9.5, '#ff6a3a')}
          <rect x="33" y="-22.5" width="9" height="5" rx="2.4" fill="${C.hoodieShade || '#d8431b'}" stroke="${OUT}" stroke-width="2" transform="rotate(18 37 -19)"/>
          <circle cx="39.5" cy="-18.5" r="5.2" fill="${C.skin || '#e8a87c'}" stroke="${OUT}" stroke-width="2.6"/>
          <path d="M42 -21 L45 -22.6 M43 -18 L46.2 -18.4" stroke="${OUT}" stroke-width="2.2" stroke-linecap="round"/>
        </g>

        <!-- neck + head -->
        <rect x="-5.5" y="-33" width="11" height="9" rx="4" fill="${C.skinShade || '#c9835a'}" stroke="${OUT}" stroke-width="2.6"/>
        <g class="head" transform="translate(0 -43)">
          <circle cx="-17" cy="1" r="4.6" fill="${C.skin || '#e8a87c'}" stroke="${OUT}" stroke-width="2.6"/>
          <circle cx="17" cy="1" r="4.6" fill="${C.skin || '#e8a87c'}" stroke="${OUT}" stroke-width="2.6"/>
          <ellipse cx="0" cy="0" rx="16.5" ry="17" fill="${C.skin || '#e8a87c'}" stroke="${OUT}" stroke-width="3"/>
          <!-- stylised hair -->
          <path d="M-16.5 -4 C -18 -17 -9 -22.5 0 -22.5 C 10 -22.5 18 -16 16.5 -4 C 13 -11 8 -13 3 -13 C -1 -9 -7 -9 -11 -6 C -13 -5 -15 -4 -16.5 -4 Z"
                fill="${C.hair || '#16181d'}" stroke="${OUT}" stroke-width="2.3" stroke-linejoin="round"/>
          <path d="M-2 -22 C 0 -26 5 -25.5 6 -22" fill="none" stroke="${C.hair || '#16181d'}" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M-8 -18 C -3 -16 2 -15 6 -12" fill="none" stroke="#3a3f4d" stroke-width="1.9" stroke-linecap="round" opacity=".9"/>
          <!-- brows -->
          <path d="M-12 -7.5 q 4 -2 8 -.5 M4 -8 q 4 -1.5 8 .5" fill="none" stroke="${C.hair || '#16181d'}" stroke-width="2.2" stroke-linecap="round"/>
          <!-- aviator tech goggles -->
          <path d="M-16 -2 C -19 -1 -19 1.5 -16 2.5 M16 -2 C 19 -1 19 1.5 16 2.5" fill="none" stroke="${OUT}" stroke-width="3.2" stroke-linecap="round"/>
          <rect x="-14.5" y="-5.6" width="12.5" height="10.4" rx="4.6" fill="rgba(142, 224, 255, .38)" stroke="${OUT}" stroke-width="2.7"/>
          <rect x="2" y="-5.6" width="12.5" height="10.4" rx="4.6" fill="rgba(142, 224, 255, .38)" stroke="${OUT}" stroke-width="2.7"/>
          <path d="M-2 -1 H2" stroke="${OUT}" stroke-width="2.7" stroke-linecap="round"/>
          <path d="M-14.5 -3.6 H-2 M2 -3.6 H14.5" stroke="#ffb02e" stroke-width="1.6" stroke-linecap="round" opacity=".95"/>
          <circle cx="-8.2" cy="0.2" r="2.1" fill="${C.ink || '#14161a'}"/>
          <circle cx="8.2" cy="0.2" r="2.1" fill="${C.ink || '#14161a'}"/>
          <circle cx="-9" cy="-0.7" r=".7" fill="#fff"/>
          <circle cx="7.4" cy="-0.7" r=".7" fill="#fff"/>
          <path d="M-11.6 -2.6 l 2.6 -1.2 M4.6 -2.6 l 2.6 -1.2" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".85"/>
          <!-- cheeks, nose, smile -->
          <ellipse cx="-11" cy="7.6" rx="3.2" ry="2" fill="${C.blush || '#f08a6c'}" opacity=".55"/>
          <ellipse cx="11" cy="7.6" rx="3.2" ry="2" fill="${C.blush || '#f08a6c'}" opacity=".55"/>
          <path d="M-1 5.4 q 1.2 1.6 0 2.6" fill="none" stroke="${C.skinShade || '#c9835a'}" stroke-width="1.9" stroke-linecap="round"/>
          <path d="M-4.4 10.4 Q 0 14 4.6 10.2" fill="none" stroke="${OUT}" stroke-width="2.2" stroke-linecap="round"/>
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
