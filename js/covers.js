/* ==========================================================================
   covers.js — original inline SVG cover art for the 12 work cards,
   plus the floating "sticker" notes beside the About headline.
   No external images: every cover is plain SVG markup generated here.
   ========================================================================== */
(function () {
  'use strict';

  const grid = (id, size, color, op) =>
    `<pattern id="${id}" width="${size}" height="${size}" patternUnits="userSpaceOnUse"><circle cx="1.2" cy="1.2" r="1.2" fill="${color}" opacity="${op}"/></pattern>`;

  const chrome = (title) => `
    <g transform="translate(22 20)">
      <rect width="276" height="168" rx="12" fill="#0b1224" fill-opacity=".34" stroke="rgba(255,255,255,.24)"/>
      <circle cx="15" cy="14" r="3.4" fill="#ff6b5a"/><circle cx="27" cy="14" r="3.4" fill="#ffc857"/><circle cx="39" cy="14" r="3.4" fill="#4ad991"/>
      <text x="52" y="17.5" font-family="JetBrains Mono, monospace" font-size="9" fill="rgba(255,255,255,.72)" letter-spacing=".04em">${title}</text>
      <line x1="0" y1="27" x2="276" y2="27" stroke="rgba(255,255,255,.14)"/>
    </g>`;

  const ART = {
    printwise: () => `
      <g transform="translate(60 74)">
        <rect x="0" y="10" width="54" height="68" rx="6" fill="#fff" transform="rotate(-9 27 44)" opacity=".82"/>
        <rect x="14" y="4" width="54" height="68" rx="6" fill="#fff" transform="rotate(-3 41 38)" opacity=".92"/>
        <rect x="28" y="0" width="54" height="68" rx="6" fill="#fff"/>
        <path d="M38 16h34M38 26h34M38 36h22" stroke="#ffb199" stroke-width="4" stroke-linecap="round"/>
        <rect x="38" y="46" width="22" height="6" rx="3" fill="#ff5a2b"/>
        <path d="M92 30c16 1 26 8 26 20" fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 5" stroke-linecap="round"/>
        <g transform="translate(150 14)">
          <rect width="62" height="80" rx="8" fill="#fff8ef"/>
          <rect x="8" y="10" width="46" height="8" rx="4" fill="#ffcf3f"/>
          <path d="M12 30h38M12 40h38M12 50h24" stroke="#c9b9a8" stroke-width="4" stroke-linecap="round"/>
          <circle cx="46" cy="62" r="9" fill="#ff5a2b"/><path d="M42 62l3 3 5-6" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </g>
      <text x="246" y="160" font-family="JetBrains Mono, monospace" font-size="11" font-weight="700" fill="#fff" text-anchor="end" opacity=".9">10 tools · 0 uploads</text>`,

    atmos: () => `
      <g transform="translate(60 72)">
        <circle cx="70" cy="40" r="24" fill="#ffe08a"/>
        <g fill="#fff" opacity=".94">
          <ellipse cx="48" cy="56" rx="30" ry="14"/><ellipse cx="70" cy="48" rx="22" ry="16"/><ellipse cx="88" cy="58" rx="22" ry="12"/>
        </g>
        <g fill="none" stroke="#fff" stroke-linecap="round" opacity=".75">
          <path d="M10 86h84M28 96h50" stroke-width="3" stroke-dasharray="2 8"/>
        </g>
        <g transform="translate(142 4)">
          <text font-family="Inter, sans-serif" font-size="42" font-weight="800" fill="#fff" letter-spacing="-.04em">24°</text>
          <text y="24" font-family="JetBrains Mono, monospace" font-size="9" fill="rgba(255,255,255,.82)">FEELS LIKE 26° · PUNE</text>
          <g transform="translate(0 44)">
            <rect width="82" height="34" rx="8" fill="rgba(8,24,52,.35)" stroke="rgba(255,255,255,.22)"/>
            <path d="M10 22c8-12 14-12 20 0s12 12 20 0 12-12 20 0" fill="none" stroke="#9be7ff" stroke-width="2.6" stroke-linecap="round"/>
          </g>
        </g>
      </g>`,

    'ats-x-ray': () => `
      <g transform="translate(64 74)">
        <rect width="92" height="104" rx="8" fill="#fff"/>
        <rect x="12" y="12" width="36" height="8" rx="4" fill="#2a1e55"/>
        <path d="M12 32h66M12 42h50M12 52h60M12 62h40M12 72h56" stroke="#c9c2e8" stroke-width="4" stroke-linecap="round"/>
        <rect x="10" y="28" width="72" height="12" rx="3" fill="#8b5cf6" opacity=".3"/>
        <rect x="10" y="46" width="52" height="10" rx="3" fill="#8b5cf6" opacity=".22"/>
        <circle cx="102" cy="72" r="26" fill="rgba(11,18,36,.55)" stroke="#fff" stroke-width="5"/>
        <circle cx="102" cy="72" r="16" fill="rgba(139,92,246,.5)"/>
        <path d="M121 91l17 17" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
        <path d="M34 82l16 12" stroke="#ff5a2b" stroke-width="5" stroke-linecap="round"/>
        <g transform="translate(154 6)">
          <rect width="82" height="26" rx="13" fill="rgba(8,14,34,.4)" stroke="rgba(255,255,255,.24)"/>
          <text x="12" y="17" font-family="JetBrains Mono, monospace" font-size="9" fill="#fff">KEYWORDS 91%</text>
          <rect y="36" width="82" height="12" rx="6" fill="rgba(255,255,255,.2)"/><rect y="36" width="68" height="12" rx="6" fill="#ffcf3f"/>
          <rect y="58" width="82" height="12" rx="6" fill="rgba(255,255,255,.2)"/><rect y="58" width="41" height="12" rx="6" fill="#ff8f6b"/>
          <rect y="80" width="82" height="12" rx="6" fill="rgba(255,255,255,.2)"/><rect y="80" width="74" height="12" rx="6" fill="#7ef0c0"/>
        </g>
      </g>`,

    docready: () => `
      <g transform="translate(72 78)">
        <rect x="34" y="0" width="88" height="104" rx="10" fill="#fff"/>
        <rect x="54" y="-8" width="48" height="20" rx="8" fill="#0d3b28"/>
        <rect x="64" y="-1" width="28" height="6" rx="3" fill="#7ef0c0"/>
        <g font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#16382c">
          <g transform="translate(48 30)"><circle r="8" fill="#22c55e"/><path d="M-4 0l3 3 5-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="16" y="4">Identity</text></g>
          <g transform="translate(48 54)"><circle r="8" fill="#22c55e"/><path d="M-4 0l3 3 5-6" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/><text x="16" y="4">Address</text></g>
          <g transform="translate(48 78)"><circle r="8" fill="none" stroke="#f59e0b" stroke-width="2.4" stroke-dasharray="3 3"/><text x="16" y="4" fill="#8a6a2a">Photo</text></g>
        </g>
        <g transform="translate(118 64)">
          <rect width="52" height="30" rx="15" fill="#22c55e"/>
          <text x="26" y="19" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="#fff">READY</text>
        </g>
      </g>`,

    projectflows: () => `
      <g transform="translate(54 70)">
        <g fill="none" stroke="rgba(255,255,255,.55)" stroke-width="2.4" stroke-linecap="round">
          <path d="M46 34c34 0 30 32 64 32"/><path d="M110 66c34 0 30-32 64-32"/><path d="M46 34c-4 34 60 26 64 68"/><path d="M174 34c4 34-60 26-64 68"/>
          <path d="M110 102v22"/>
        </g>
        <g font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="600">
          <g transform="translate(6 16)"><rect width="64" height="34" rx="9" fill="#fff"/><circle cx="14" cy="17" r="5" fill="#f59e0b"/><text x="24" y="20" fill="#3b2a08">PLAN</text></g>
          <g transform="translate(150 16)"><rect width="64" height="34" rx="9" fill="#fff"/><circle cx="14" cy="17" r="5" fill="#ff5a2b"/><text x="24" y="20" fill="#3b1f08">BUILD</text></g>
          <g transform="translate(78 50)"><rect width="64" height="34" rx="9" fill="#141d38" stroke="#ffcf3f" stroke-width="2"/><circle cx="14" cy="17" r="5" fill="#ffcf3f"/><text x="24" y="20" fill="#ffe9a8">SHIP</text></g>
          <g transform="translate(46 106)"><rect width="56" height="30" rx="9" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.4)"/><text x="28" y="19" text-anchor="middle" fill="#fff">REVIEW</text></g>
          <g transform="translate(120 106)"><rect width="56" height="30" rx="9" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.4)"/><text x="28" y="19" text-anchor="middle" fill="#fff">SPRINT</text></g>
        </g>
      </g>`,

    '60sec-news': () => `
      <g transform="translate(56 72)">
        <text x="0" y="64" font-family="Inter, sans-serif" font-size="76" font-weight="900" fill="#fff" letter-spacing="-.06em">60</text>
        <text x="96" y="42" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#ffd0c8" letter-spacing=".14em">SEC</text>
        <circle cx="130" cy="70" r="24" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="4"/>
        <path d="M130 46a24 24 0 0 1 20 37" fill="none" stroke="#ffcf3f" stroke-width="4" stroke-linecap="round"/>
        <path d="M130 56v14l10 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <g transform="translate(166 6)">
          <rect width="94" height="100" rx="8" fill="#fff8f4"/>
          <rect x="10" y="10" width="44" height="10" rx="3" fill="#ef4444"/>
          <rect x="60" y="10" width="24" height="10" rx="3" fill="rgba(20,20,40,.14)"/>
          <rect x="10" y="28" width="74" height="34" rx="4" fill="#201a1a" opacity=".86"/>
          <path d="M18 44h30M18 52h44" stroke="rgba(255,255,255,.5)" stroke-width="4" stroke-linecap="round"/>
          <path d="M10 72h72M10 82h52M10 92h62" stroke="#d9c9c4" stroke-width="4" stroke-linecap="round"/>
        </g>
      </g>`,

    proofstack: () => `
      <g transform="translate(64 74)">
        <g transform="translate(10 74) rotate(-5)"><rect width="164" height="44" rx="12" fill="rgba(255,255,255,.28)"/></g>
        <g transform="translate(6 48) rotate(-2)"><rect width="164" height="44" rx="12" fill="rgba(255,255,255,.55)"/></g>
        <g><rect width="168" height="48" rx="12" fill="#fff"/>
          <circle cx="26" cy="24" r="13" fill="#8b5cf6"/><path d="M20 24l4 4 8-9" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="48" y="21" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#2a1e48">Verified customer</text>
          <text x="48" y="35" font-family="JetBrains Mono, monospace" font-size="7.5" fill="#7d7494">proofstack · badge #0421</text>
          <g transform="translate(132 24)" fill="#ffb020">
            <path d="M0-7l2.2 4.6 5 .7-3.6 3.5.9 5L0 4.4-4.5 6.8l.9-5L-7.2-1.8l5-.7z"/>
          </g>
        </g>
        <g transform="translate(74 4) rotate(6)"><rect width="88" height="22" rx="11" fill="#ffcf3f"/><text x="44" y="15" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700" fill="#3b2a08">★ ★ ★ ★ ★</text></g>
      </g>`,

    stackradar: () => `
      <g transform="translate(230 128)">
        <g fill="none" stroke="rgba(255,255,255,.38)" stroke-width="1.6">
          <circle r="56"/><circle r="38"/><circle r="20"/><path d="M-60 0h120M0-60v120M-42-42l84 84M42-42l-84 84"/>
        </g>
        <path d="M0-46 40-12 26 34-26 24-44-14z" fill="rgba(126,240,200,.42)" stroke="#fff" stroke-width="2.6" stroke-linejoin="round"/>
        <g fill="#fff"><circle cx="0" cy="-46" r="3.6"/><circle cx="40" cy="-12" r="3.6"/><circle cx="26" cy="34" r="3.6"/><circle cx="-26" cy="24" r="3.6"/><circle cx="-44" cy="-14" r="3.6"/></g>
      </g>
      <g transform="translate(54 92)" font-family="JetBrains Mono, monospace" font-size="9" font-weight="600">
        <rect width="112" height="24" rx="7" fill="rgba(6,36,34,.5)" stroke="rgba(255,255,255,.26)"/><circle cx="12" cy="12" r="3.4" fill="#7ef0c0"/><text x="22" y="15.5" fill="#fff">React  ·  v18</text>
        <rect y="32" width="94" height="24" rx="7" fill="rgba(6,36,34,.5)" stroke="rgba(255,255,255,.26)"/><circle cx="12" cy="44" r="3.4" fill="#ffcf3f"/><text x="22" y="47.5" fill="#fff">Edge  ·  Worker</text>
        <rect y="64" width="102" height="24" rx="7" fill="rgba(6,36,34,.5)" stroke="rgba(255,255,255,.26)"/><circle cx="12" cy="76" r="3.4" fill="#ff9a7a"/><text x="22" y="79.5" fill="#fff">TS  ·  strict</text>
      </g>`,

    'nexus-ai': () => `
      <g transform="translate(64 72)" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700">
        <g transform="translate(0 0)"><rect width="44" height="44" rx="11" fill="#fff"/><text x="22" y="27" text-anchor="middle" fill="#1d3f8f">✦</text></g>
        <g transform="translate(52 0)"><rect width="44" height="44" rx="11" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.35)"/><text x="22" y="27" text-anchor="middle" fill="#fff">{ }</text></g>
        <g transform="translate(104 0)"><rect width="44" height="44" rx="11" fill="#ffcf3f"/><text x="22" y="27" text-anchor="middle" fill="#1d2a5c">AI</text></g>
        <g transform="translate(0 52)"><rect width="44" height="44" rx="11" fill="rgba(255,255,255,.18)" stroke="rgba(255,255,255,.35)"/><text x="22" y="27" text-anchor="middle" fill="#fff">01</text></g>
        <g transform="translate(52 52)"><rect width="44" height="44" rx="11" fill="#fff"/><text x="22" y="27" text-anchor="middle" fill="#1d3f8f">&lt;/&gt;</text></g>
        <g transform="translate(104 52)"><rect width="44" height="44" rx="11" fill="rgba(10,22,64,.5)" stroke="rgba(255,255,255,.35)"/><text x="22" y="27" text-anchor="middle" fill="#9fd0ff">API</text></g>
        <g transform="translate(156 0)"><rect width="42" height="96" rx="11" fill="#fff" fill-opacity=".92"/><text x="21" y="30" text-anchor="middle" fill="#1d3f8f">N</text><text x="21" y="48" text-anchor="middle" fill="#1d3f8f">E</text><text x="21" y="66" text-anchor="middle" fill="#1d3f8f">X</text><text x="21" y="84" text-anchor="middle" fill="#1d3f8f">U</text></g>
        <text x="0" y="124" fill="rgba(255,255,255,.8)" font-size="8.5">CURATED AI DIRECTORY · 120+ TOOLS</text>
      </g>`,

    'typing-website': () => `
      <g transform="translate(58 76)">
        <text x="0" y="26" font-family="JetBrains Mono, monospace" font-size="10" font-weight="700" fill="rgba(255,255,255,.78)" letter-spacing=".1em">WPM</text>
        <text x="0" y="70" font-family="Inter, sans-serif" font-size="52" font-weight="900" fill="#fff" letter-spacing="-.05em">84</text>
        <rect x="88" y="44" width="3" height="30" rx="1.5" fill="#ffcf3f"/>
        <text x="98" y="68" font-family="JetBrains Mono, monospace" font-size="12" font-weight="700" fill="#ffcf3f">98%</text>
        <g transform="translate(146 2)" fill="#fff">
          <g>${[0,1,2,3,4,5,6,7].map(i => `<rect x="${i*20}" y="0" width="16" height="16" rx="4" opacity=".92"/>`).join('')}</g>
          <g transform="translate(10 20)">${[0,1,2,3,4,5,6].map(i => `<rect x="${i*20}" y="0" width="16" height="16" rx="4" opacity=".82"/>`).join('')}</g>
          <g transform="translate(20 40)">${[0,1,2,3,4,5,6].map(i => `<rect x="${i*20}" y="0" width="16" height="16" rx="4" opacity=".72"/>`).join('')}</g>
          <g transform="translate(50 60)"><rect width="88" height="16" rx="4" fill="#ffcf3f"/></g>
        </g>
      </g>`,

    'toolverse-ai': () => `
      <g transform="translate(62 72)" font-family="JetBrains Mono, monospace" font-size="9" font-weight="700">
        <g transform="translate(0 0)"><rect width="64" height="64" rx="14" fill="#fff"/><g transform="translate(14 14)" fill="#3a1a2c"><rect width="15" height="15" rx="3"/><rect x="21" width="15" height="15" rx="3" opacity=".5"/><rect y="21" width="15" height="15" rx="3" opacity=".5"/><rect x="21" y="21" width="15" height="15" rx="3"/></g><text x="32" y="59" text-anchor="middle" fill="#6b3a55">CALC</text></g>
        <g transform="translate(74 0)"><rect width="64" height="64" rx="14" fill="rgba(10,20,44,.4)" stroke="rgba(255,255,255,.3)"/><circle cx="32" cy="26" r="15" fill="none" stroke="#fff" stroke-width="4"/><path d="M32 17v9l7 4" fill="none" stroke="#ffcf3f" stroke-width="3" stroke-linecap="round"/><text x="32" y="59" text-anchor="middle" fill="#fff">FOCUS</text></g>
        <g transform="translate(148 0)"><rect width="64" height="64" rx="14" fill="rgba(255,255,255,.16)" stroke="rgba(255,255,255,.3)"/><g transform="translate(14 14)" fill="#fff"><rect width="13" height="13" rx="2"/><rect x="20" width="16" height="16" rx="2" fill="none" stroke="#fff" stroke-width="3"/><rect y="20" width="16" height="16" rx="2" fill="none" stroke="#fff" stroke-width="3"/><rect x="22" y="22" width="12" height="12" rx="2"/></g><text x="32" y="59" text-anchor="middle" fill="#fff">QR</text></g>
        <g transform="translate(0 74)"><rect width="104" height="36" rx="12" fill="#fff" fill-opacity=".92"/><path d="M14 22h14M48 22h44" stroke="#c58aa6" stroke-width="4" stroke-linecap="round"/><circle cx="38" cy="18" r="5" fill="#f472b6"/></g>
        <g transform="translate(114 74)"><rect width="98" height="36" rx="12" fill="#ffcf3f"/><text x="49" y="23" text-anchor="middle" fill="#3a1a2c">KEY · 8ch</text></g>
      </g>`,

    'futuristic-portfolio': () => `
      <g transform="translate(160 104)">
        <ellipse rx="86" ry="24" fill="none" stroke="rgba(255,255,255,.45)" stroke-width="2.4" transform="rotate(-18)"/>
        <circle r="44" fill="url(#g-fp)"/>
        <circle r="44" fill="none" stroke="rgba(255,255,255,.6)" stroke-width="2"/>
        <path d="M-44 0a44 44 0 0 0 88 0" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="3"/>
        <ellipse rx="86" ry="24" fill="none" stroke="rgba(255,255,255,.8)" stroke-width="2.4" transform="rotate(-18)" stroke-dasharray="118 300"/>
        <circle cx="-74" cy="30" r="6" fill="#ffcf3f"/>
        <g fill="#fff"><circle cx="-92" cy="-56" r="2"/><circle cx="70" cy="-62" r="2.6"/><circle cx="96" cy="-14" r="1.8"/><circle cx="-48" cy="-74" r="1.6"/></g>
      </g>
      <g transform="translate(54 84)">
        <rect width="74" height="24" rx="12" fill="rgba(10,16,36,.5)" stroke="rgba(255,255,255,.3)"/><text x="37" y="15.6" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" fill="#fff">LUXE UI</text>
        <rect y="32" width="86" height="24" rx="12" fill="#fff"/><text x="43" y="47.6" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" fill="#3a1630">CINEMATIC</text>
      </g>`
  };

  // Background palettes: [from, via, to] for each project's gradient
  const BG = {
    printwise: ['#3a1608', '#c8441a', '#ff8a4c'],
    atmos: ['#062138', '#0e5a92', '#48b7e8'],
    'ats-x-ray': ['#1a1040', '#4c2fa8', '#9d7bff'],
    docready: ['#062a1c', '#0e6b45', '#36c98a'],
    projectflows: ['#2c1c04', '#8a5a0c', '#f5b83d'],
    '60sec-news': ['#2a0808', '#8f1d1d', '#f05545'],
    proofstack: ['#1c0f3d', '#5534a8', '#a98bff'],
    stackradar: ['#04201f', '#0a5c58', '#23b8a6'],
    'nexus-ai': ['#061432', '#123a86', '#4b93f5'],
    'typing-website': ['#241b02', '#7a5a08', '#e9bb2a'],
    'toolverse-ai': ['#2a0c1c', '#8c2f60', '#f78db8'],
    'futuristic-portfolio': ['#2a0a1a', '#8e2348', '#ff8fa3']
  };
  const TITLES = {
    printwise: 'printwise — pdf toolkit',
    atmos: 'atmos — weather telemetry',
    'ats-x-ray': 'ats x-ray — resume parser',
    docready: 'docready — checklist',
    projectflows: 'projectflows — workflow map',
    '60sec-news': '60sec.news — ai briefing',
    proofstack: 'proofstack — proof widgets',
    stackradar: 'stackradar — tech radar',
    'nexus-ai': 'nexus ai — tools directory',
    'typing-website': 'rupesh ishi typing — wpm',
    'toolverse-ai': 'toolverse ai — utility suite',
    'futuristic-portfolio': 'futuristic portfolio — v1'
  };

  function coverSVG(key) {
    const bg = BG[key] || ['#101a33', '#27406e', '#5b8bd9'];
    const art = ART[key] ? ART[key]() : '';
    const title = TITLES[key] || '';
    return `<svg viewBox="0 0 320 208" preserveAspectRatio="xMidYMid slice" role="img" aria-hidden="true">
      <defs>
        <linearGradient id="bg-${key}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${bg[0]}"/><stop offset=".55" stop-color="${bg[1]}"/><stop offset="1" stop-color="${bg[2]}"/>
        </linearGradient>
        <radialGradient id="gl-${key}" cx=".2" cy="0" r=".9">
          <stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="g-fp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe1ea"/><stop offset=".5" stop-color="#ff8fa3"/><stop offset="1" stop-color="#b23a5c"/></linearGradient>
        ${grid('dots-' + key, 14, '#fff', .16)}
      </defs>
      <rect width="320" height="208" fill="url(#bg-${key})"/>
      <rect width="320" height="208" fill="url(#dots-${key})"/>
      <rect width="320" height="208" fill="url(#gl-${key})"/>
      <circle cx="292" cy="22" r="74" fill="#fff" opacity=".07"/>
      ${chrome(title)}
      ${art}
    </svg>`;
  }

  function initCovers() {
    document.querySelectorAll('[data-cover]').forEach((el) => {
      el.innerHTML = coverSVG(el.dataset.cover);
    });
  }

  function initStickers() {
    const host = document.getElementById('stickers');
    if (!host) return;
    const stickers = [
      { html: '☕ <b>coffee</b>-fuelled', top: '7%', left: '56%', rot: '-6deg', sp: 0.1 },
      { html: '<b>&lt;/&gt;</b> vanilla JS heart', top: '36%', right: '3%', rot: '5deg', sp: -0.12 },
      { html: '⚡ <b>AI</b>-assisted, human shipped', left: '43%', bottom: '3.2%', rot: '3deg', sp: 0.14 },
      { html: '<b>PWA</b> ready · offline first', top: '21%', right: '20%', rot: '-4deg', sp: -0.08 }
    ];
    host.innerHTML = stickers.map((s) => {
      const pos = [];
      if (s.top) pos.push(`top:${s.top}`); if (s.bottom) pos.push(`bottom:${s.bottom}`);
      if (s.left) pos.push(`left:${s.left}`); if (s.right) pos.push(`right:${s.right}`);
      return `<span class="sticker" data-sp="${s.sp}" style="${pos.join(';')};--sr:${s.rot}">${s.html}</span>`;
    }).join('');
  }

  window.Covers = { init: initCovers, stickers: initStickers, svg: coverSVG };
})();
