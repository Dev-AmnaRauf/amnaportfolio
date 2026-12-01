/* =========================================================
   EDIT YOUR DETAILS HERE
   ========================================================= */
const PROFILE = {
  name: 'Amna',
  email: 'amnarauf442@gmail.com',
  github: 'https://github.com/Dev-AmnaRauf',
  linkedin: 'https://www.linkedin.com/in/amnarauf929',
  location: 'Pakistan · Remote',
  timeZone: 'Asia/Karachi',
  photo: 'assets/img/amna-portrait.jpg',   // <- apni photo (khali '' chhoro to "A" monogram dikhega)
};

/* =========================================================
   PROJECTS
   ========================================================= */
const IMG = 'assets/img/';
const ICO = 'assets/icons/';
const PROJECTS = [
  {
    id: 'minimart', type: 'game', title: 'Mini Mart', kind: '3D Idle Arcade Game', year: '2026', platforms: 'Android · iOS',
    color: '#8ee04a', icon: IMG + 'minimart-icon.png', repo: 'https://github.com/Dev-AmnaRauf/MiniMart-Game-',
    tagline: 'A full 3D store tycoon — rendered natively on the phone.',
    desc: 'Walk your character around with a joystick, harvest produce, stock shelves, take cash at the counter and unlock new stations one by one. When a store is finished, a delivery van drives you to the next, fancier one — and the stores never run out.',
    metrics: [['3D', 'three.js via expo-gl'], ['11+', 'stations in the production chain'], ['∞', 'endless stores to build']],
    stack: ['React Native', 'TypeScript', 'three.js', 'expo-gl', 'Firebase', 'Crashlytics', 'Unity LevelPlay', 'Play Games'],
    features: [
      'Touch-anywhere joystick movement with two-finger pinch to zoom',
      'Production chains: potato → chips, wheat → flour → bread, seeds → atta & oil',
      'Customers with carts, a checkout queue, and a drive-thru with car orders',
      'Random thief events — catch them with the NET before they grab your cash',
      'Office to hire a cashier and up to 3 helpers, with upgradable helper levels',
      'Online “Top Earners” leaderboard on Firebase, guest or Google Play sign-in',
    ],
    visual: { kind: 'phones', imgs: ['minimart-3.jpg', 'minimart-2.jpg', 'minimart-6.jpg'] },
    gallery: ['minimart-1.jpg', 'minimart-2.jpg', 'minimart-3.jpg', 'minimart-4.jpg', 'minimart-5.jpg', 'minimart-6.jpg'],
  },
  {
    id: 'nova', type: 'app', title: 'NovaAI', kind: 'AI Productivity App', year: '2025', platforms: 'Android · iOS',
    color: '#8b7bff', icon: null, iconText: 'N',
    tagline: 'Your habits, goals and focus — coached by AI.',
    desc: 'An all-in-one personal productivity app: habits, goals, tasks, a focus timer, calendar and analytics, plus an AI assistant powered by Google Gemini that helps plan your day and keeps you accountable.',
    metrics: [['AI', 'Gemini-powered assistant'], ['10+', 'feature modules'], ['30+', 'screens']],
    stack: ['React Native', 'JavaScript', 'Gemini API', 'Firebase', 'Reanimated', 'React Navigation', 'Linear Gradient'],
    features: [
      'AI assistant chat built on the Google Gemini API',
      'Habits and goals with add, edit and detail views and streak tracking',
      'Focus timer, calendar view and task planning',
      'Analytics and progress screens to visualise your consistency',
      'Firebase authentication with sign-up, login and password reset',
      'Smooth Reanimated transitions with bottom tabs + stack navigation',
    ],
    visual: { kind: 'mock', mock: 'nova' },
    gallery: null,
  },
  {
    id: 'laza', type: 'app', title: 'Laza', kind: 'E-Commerce App', year: '2025', platforms: 'Android · iOS',
    color: '#f2c14e', icon: null, iconText: 'L',
    tagline: 'A fashion store in your pocket — with real payments.',
    desc: 'A full shopping app from welcome screen to order confirmation: browse brands and products, save to wishlist, manage cart, add addresses with country/state pickers, pay securely with Stripe and track orders.',
    metrics: [['22', 'screens built'], ['Stripe', 'secure card payments'], ['3', 'navigators combined']],
    stack: ['React Native', 'JavaScript', 'Stripe', 'Firebase Auth', 'Firestore', 'React Navigation', 'Country-State-City'],
    features: [
      'Auth flow: sign up, sign in, forgot password and code verification',
      'Home with brands, product grid, detail screens and reviews',
      'Wishlist, cart and saved cards with add-new-card flow',
      'Address book with country, state and city pickers',
      'Stripe payments and order confirmation',
      'Drawer + bottom tabs + native stack navigation working together',
    ],
    visual: { kind: 'mock', mock: 'laza' },
    gallery: null,
  },
  {
    id: 'ring', type: 'game', title: 'Ring Target', kind: 'One-Tap Arcade Game', year: '2026', platforms: 'Android',
    color: '#ff5b4f', icon: IMG + 'ring-icon.png',
    tagline: 'One tap. One shot. Everything else is timing.',
    desc: 'A spinning target, drifting gaps and orbiting hazards — and a single control. Thread your shot through a window barely wide enough, and the game gets faster with every point. The palette flips every five points, so you can tell how deep a run went just by its colour.',
    metrics: [['1', 'tap — the only control'], ['5', 'points per palette flip'], ['0s', 'restart after game over']],
    stack: ['React Native', 'JavaScript', 'Skia', 'Reanimated', 'Firebase', 'Google Sign-In', 'CodePush OTA', 'Unity LevelPlay'],
    features: [
      'Skia-rendered rings and hazards animated on the UI thread for buttery 60fps',
      'Difficulty curve that speeds up the target and tightens gaps as score climbs',
      'Missions, coins, rewards and unlockable skins for long-term progression',
      'Global leaderboard with Firebase and Google Sign-In',
      'Share-your-score cards generated with view-shot + native share sheet',
      'Over-the-air updates with CodePush, plus a full Play Store listing kit',
    ],
    visual: { kind: 'phones', imgs: ['ring-1.jpg', 'ring-2.jpg', 'ring-4.jpg'] },
    gallery: ['ring-1.jpg', 'ring-2.jpg', 'ring-3.jpg', 'ring-4.jpg', 'ring-5.jpg'],
  },
  {
    id: 'blade', type: 'game', title: 'BladeLoop', kind: 'Arcade Side-Scroller', year: '2026', platforms: 'Android · iOS',
    color: '#8b7bff', icon: IMG + 'blade-icon.png', repo: 'https://github.com/Dev-AmnaRauf/BladeLoop-Game',
    tagline: 'Tap. Dodge. Survive the blades.',
    desc: 'A corridor of spinning blades scrolls in from the right while gravity pulls your ball to the floor. Tap to throw it up, drag to nudge it forward or back. Twenty hand-authored levels lead into an endless road, wrapped in a coin economy and a global leaderboard.',
    metrics: [['20', 'hand-authored levels'], ['∞', 'endless mode after'], ['2', 'ad networks mediated']],
    stack: ['React Native 0.87', 'React 19', 'TypeScript', 'Firebase', 'Play Games', 'Google Sign-In', 'Unity LevelPlay', 'Jest'],
    features: [
      'Custom physics: gravity, tap impulse and drag-to-nudge along the run',
      '20 authored levels with checkpoints, then an endless procedurally fed road',
      'Level map, coin economy and celebratory “Awesome / Superb / Brilliant” titles',
      'Anonymous + Google auth with a Firestore-backed global leaderboard',
      'Unity LevelPlay mediation with Meta Audience Network',
      'Documented functional requirements, game algorithm and device test reports',
    ],
    visual: { kind: 'land', feature: 'blade-feature.jpg', img: 'blade-3.jpg' },
    gallery: ['blade-feature.jpg', 'blade-1.jpg', 'blade-2.jpg', 'blade-3.jpg', 'blade-4.jpg', 'blade-5.jpg'], land: true,
  },
  {
    id: 'dfood', type: 'app', title: 'DFood', kind: 'Food Delivery App', year: '2025', platforms: 'Android · iOS',
    color: '#ff7a1a', icon: null, iconText: 'D',
    tagline: 'From craving to doorstep — with live order tracking.',
    desc: 'A complete food delivery experience: onboarding, phone OTP sign-up, location picking, restaurant discovery, food details, cart, checkout with cards, and real-time order tracking on a live map with route directions.',
    metrics: [['21', 'screens designed & built'], ['Live', 'map route tracking'], ['OTP', 'phone verification']],
    stack: ['React Native', 'JavaScript', 'Firebase Auth', 'Firestore', 'React Native Maps', 'Maps Directions', 'Lucide'],
    features: [
      'Three-step onboarding and OTP-verified sign-up',
      'Location access and saved delivery addresses',
      'Category chips, search, restaurant pages and food detail with sizes',
      'Cart with empty states, payment method selection and add-card flow',
      'Order success and live tracking with map directions to your door',
      'Profile & account management backed by Firebase',
    ],
    visual: { kind: 'phones', imgs: ['food-2.jpg', 'food-3.jpg', 'food-5.jpg'] },
    gallery: ['food-1.jpg', 'food-2.jpg', 'food-3.jpg', 'food-4.jpg', 'food-5.jpg', 'food-6.jpg', 'food-7.jpg', 'food-8.jpg', 'food-9.jpg'],
  },
  {
    id: 'arrow', type: 'game', title: 'Arrow Hit', kind: 'Puzzle Game', year: '2026', platforms: 'Android',
    color: '#ff8a1f', icon: IMG + 'arrow-icon.png',
    tagline: 'Find the way out. Tap. Slide. Escape!',
    desc: 'A clean, satisfying arrow-maze puzzler. Every arrow slides in the direction it points — clear the board in the right order to escape. Levels are grouped into themed worlds, with a fresh daily challenge to keep the habit going.',
    metrics: [['8', 'themed worlds'], ['1', 'daily challenge'], ['∞', 'endless levels']],
    stack: ['React Native', 'TypeScript', 'Custom puzzle engine', 'AsyncStorage', 'Safe Area'],
    features: [
      'Custom puzzle engine that validates moves and solvable board states',
      '8 worlds — Neon Meadow, Azure Bay, Amber Canyon, Violet Peaks, Crimson Isle, Frost Valley, Golden Dunes, Candy Clouds',
      'Daily challenge mode alongside endless level progression',
      'Onboarding, level select and offline progress saved on device',
      'Hand-built store assets: icon variants and feature graphic generated in code',
    ],
    visual: { kind: 'feature', feature: 'arrow-feature.jpg' },
    gallery: ['arrow-feature.jpg'], land: true,
  },
];

/* Skill logo marquee */
const LOGOS_1 = [
  ['React Native', 'react.svg'], ['JavaScript', 'javascript.svg'], ['TypeScript', 'typescript.svg'], ['Redux', 'redux.svg'],
  ['Firebase', 'firebase.svg'], ['Expo', null, '⌃'], ['Node.js', 'nodejs.svg'], ['three.js', 'threejs.svg', null, true], ['REST APIs', null, '{ }'],
];
const LOGOS_2 = [
  ['Android Studio', 'androidstudio.svg'], ['Xcode', 'xcode.svg'], ['Git', 'git.svg'], ['GitHub', 'github.svg', null, true],
  ['VS Code', 'vscode.svg'], ['Figma', 'figma.svg'], ['Postman', 'postman.svg'], ['Jest', 'jest.svg'], ['Android', 'android.svg'], ['iOS', 'apple.svg', null, true],
];

/* Hero carousel screens */
const CAROUSEL = [
  ['minimart-2.jpg', '#8ee04a', 'Mini Mart'], ['food-3.jpg', '#ff7a1a', 'DFood'], ['ring-2.jpg', '#ff5b4f', 'Ring Target'],
  ['minimart-4.jpg', '#8ee04a', 'Mini Mart'], ['food-5.jpg', '#ff7a1a', 'DFood'], ['ring-4.jpg', '#4fd8ff', 'Ring Target'],
  ['minimart-6.jpg', '#8ee04a', 'Mini Mart'], ['food-8.jpg', '#ff7a1a', 'DFood'],
];

/* ---------- helpers ---------- */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
const isMobile = window.matchMedia('(max-width: 900px), (hover: none)').matches;
const isPreview = /[?&]preview\b/.test(location.search);
let lenis = null;

/* ---------- profile ---------- */
function applyProfile() {
  $$('[data-profile="email"]').forEach((el) => (el.textContent = PROFILE.email));
  $$('[data-profile="email-link"]').forEach((el) => (el.href = 'mailto:' + PROFILE.email));
  $$('[data-profile="github"]').forEach((el) => (el.href = PROFILE.github));
  $$('[data-profile="linkedin"]').forEach((el) => (el.href = PROFILE.linkedin));
  $$('[data-profile="location"]').forEach((el) => (el.textContent = PROFILE.location));
  $('#year').textContent = new Date().getFullYear();
  if (PROFILE.photo) {
    const img = $('#portraitImg');
    img.onload = () => { img.hidden = false; $('#portraitFallback').hidden = true; };
    img.src = PROFILE.photo;
  }
}

/* ---------- split text ---------- */
function splitText() {
  $$('[data-split]').forEach((root) => {
    let ci = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((n) => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((w) => {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(' ')); return; }
            const word = document.createElement('span');
            word.className = 'word';
            [...w].forEach((ch) => {
              const c = document.createElement('span');
              c.className = 'char'; c.textContent = ch; c.style.setProperty('--ci', ci++);
              word.appendChild(c);
            });
            frag.appendChild(word);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.classList.contains('grad-text')) {
          // gradient text animates as one block so background-clip keeps working
          const word = document.createElement('span');
          word.className = 'word';
          n.replaceWith(word); word.appendChild(n);
          n.classList.add('char'); n.style.setProperty('--ci', ci); ci += 4;
        } else if (n.nodeType === 1) walk(n);
      });
    };
    walk(root);
    root.setAttribute('aria-label', root.textContent.replace(/\s+/g, ' ').trim());
  });
}

/* ---------- mock screens ---------- */
const MOCKS = {
  nova: () => `
    <div class="phone"><div class="screen nova">
      <div class="nova__hello">Good morning 👋</div>
      <div class="nova__name">Let's make today count</div>
      <div class="nova__ring"><div class="ring"></div><div><b>Daily progress</b><span>5 of 7 habits done</span></div></div>
      <div class="habit done"><i></i><span>Morning workout</span><em>07:00</em></div>
      <div class="habit done"><i></i><span>Read 20 pages</span><em>08:30</em></div>
      <div class="habit"><i></i><span>Deep work · 90 min</span><em>10:00</em></div>
      <div class="habit"><i></i><span>Drink 8 glasses</span><em>all day</em></div>
      <div class="nova__tabs"><span></span><span></span><span></span><span></span><span></span></div>
    </div></div>
    <div class="phone"><div class="screen chat">
      <div class="chat__head"><i></i>Nova Assistant</div>
      <div class="bubble me">Plan my afternoon around my goals</div>
      <div class="bubble ai">Sure! 2–3:30pm deep work on your project, 15 min walk, then 4pm review your habits. Want me to add these to your calendar?</div>
      <div class="bubble me">Yes please ✨</div>
      <div class="bubble ai typing"><span></span><span></span><span></span></div>
      <div class="chat__input">Ask Nova anything…</div>
    </div></div>`,
  laza: () => `
    <div class="phone"><div class="screen shop">
      <div class="shop__top">Laza<i></i></div>
      <div class="shop__search">Search…</div>
      <div class="shop__banner"><b>New Season</b><span>Up to 40% off hoodies</span></div>
      <div class="shop__grid">
        <div class="prod"><div style="background:#e9f6f1"><img src="${IMG}shop-1.png" alt=""></div><b>Club Fleece</b><span>$99</span></div>
        <div class="prod"><div style="background:#eef0fb"><img src="${IMG}shop-2.png" alt=""></div><b>Tech Hoodie</b><span>$120</span></div>
        <div class="prod"><div style="background:#fbf1e7"><img src="${IMG}shop-3.png" alt=""></div><b>Sportswear</b><span>$85</span></div>
        <div class="prod"><div style="background:#f3eef8"><img src="${IMG}shop-4.png" alt=""></div><b>Essential Tee</b><span>$45</span></div>
      </div>
    </div></div>
    <div class="phone"><div class="screen cart">
      <div class="shop__top">Cart<i></i></div>
      <div class="cart__item"><div style="background:#e9f6f1"><img src="${IMG}shop-1.png" alt=""></div><span><b>Club Fleece</b>Size M</span><em>$99</em></div>
      <div class="cart__item"><div style="background:#eef0fb"><img src="${IMG}shop-2.png" alt=""></div><span><b>Tech Hoodie</b>Size L</span><em>$120</em></div>
      <div class="cart__item"><div style="background:#f3eef8"><img src="${IMG}shop-4.png" alt=""></div><span><b>Essential Tee</b>Size S</span><em>$45</em></div>
      <div class="cart__total"><span>Total</span><span>$264</span></div>
      <div class="cart__pay">Checkout with Stripe</div>
    </div></div>`,
};

function iconHTML(p) {
  if (p.icon) return `<div class="project__icon"><img src="${p.icon}" alt="${esc(p.title)} icon" loading="lazy"></div>`;
  return `<div class="project__icon" style="background:${p.color};color:#0b0b0b;font:italic 400 2rem var(--serif)">${p.iconText}</div>`;
}
function stageHTML(p) {
  const v = p.visual;
  if (v.kind === 'phones') return `<div class="stage__inner st-phones">${v.imgs.map((i) => `<div class="phone"><img src="${IMG + i}" alt="${esc(p.title)} screenshot" loading="lazy"></div>`).join('')}</div>`;
  if (v.kind === 'land') return `<div class="stage__inner st-land"><img class="feature" src="${IMG + v.feature}" alt="${esc(p.title)} feature graphic" loading="lazy"><div class="tablet"><img src="${IMG + v.img}" alt="${esc(p.title)} gameplay" loading="lazy"></div></div>`;
  if (v.kind === 'feature') return `<div class="stage__inner st-feature"><img class="feature" src="${IMG + v.feature}" alt="${esc(p.title)} feature graphic" loading="lazy"><img class="app-icon" src="${p.icon}" alt="" loading="lazy"></div>`;
  return `<div class="stage__inner st-mock">${MOCKS[v.mock]()}</div>`;
}
const metricsHTML = (p) => `<div class="metrics">${p.metrics.map(([b, s]) => `<div class="metric"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('')}</div>`;
const repoHTML = (p) => (p.repo ? `<a class="btn btn--ghost" href="${p.repo}" target="_blank" rel="noopener" data-magnetic><span class="btn__text" data-text="Source code">Source code</span></a>` : '');
const tagsHTML = (arr) => `<ul class="tags">${arr.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

function renderProjects() {
  $('#projects').innerHTML = PROJECTS.map((p, i) => `
    <article class="project" data-type="${p.type}" style="--pc:${p.color};--i:${i}">
      <div class="project__info">
        <div class="project__top">
          ${iconHTML(p)}
          <div class="project__meta"><span class="project__kind">${esc(p.kind)}</span><span class="mono">${p.year} · ${esc(p.platforms)}</span></div>
          <span class="project__no">${String(i + 1).padStart(2, '0')}</span>
        </div>
        <h3>${esc(p.title)}</h3>
        <p class="project__tagline">${esc(p.tagline)}</p>
        <p class="project__desc">${esc(p.desc)}</p>
        ${metricsHTML(p)}
        ${tagsHTML(p.stack)}
        <div class="project__actions"><button class="btn project__open" data-open="${p.id}" data-magnetic><span class="btn__text" data-text="View case study">View case study</span><span class="btn__icon">↗</span></button>${repoHTML(p)}</div>
      </div>
      <div class="project__stage" data-open="${p.id}" data-cursor="view" role="button" tabindex="0" aria-label="Open ${esc(p.title)} case study">${stageHTML(p)}</div>
    </article>`).join('');
}

function renderLogos() {
  const pill = ([name, file, glyph, mono]) =>
    `<span class="logo-pill">${file ? `<img src="${ICO + file}" alt="" class="${mono ? 'mono-logo' : ''}" loading="lazy">` : `<span class="ico-badge">${glyph}</span>`}${esc(name)}</span>`;
  const fill = (el, list) => { const h = list.map(pill).join(''); el.innerHTML = h + h; };
  fill($('#logoRow1'), LOGOS_1);
  fill($('#logoRow2'), LOGOS_2);
}

/* ---------- hero 3D carousel ---------- */
function initCarousel() {
  const ring = $('#carouselRing');
  const box = $('#carousel');
  const n = CAROUSEL.length;
  const w = 150, gap = 34;
  const R = Math.round((w + gap) / (2 * Math.tan(Math.PI / n)));
  ring.innerHTML = CAROUSEL.map(([img, c, name], i) => `
    <div class="c-item" style="transform:rotateY(${(360 / n) * i}deg) translateZ(${R}px);--pc:${c}">
      <div class="c-face c-front"><img src="${IMG + img}" alt="" draggable="false"></div>
      <div class="c-face c-back"><span>${esc(name)}</span></div>
    </div>`).join('');
  if (isMobile) {
    // Mobile: simple 2D loop (stable, no 3D layering bugs, light on GPU)
    box.classList.add('is-flat');
    const items = CAROUSEL.map(([img]) => `<div class="c-flat-item"><img src="${IMG + img}" alt="" draggable="false" decoding="async"></div>`).join('');
    ring.innerHTML = `<div class="c-flat-track">${items}${items}</div>`;
    return;
  }
  const fronts = $('.c-front', ring);
  const baseTilt = () => (innerWidth <= 760 ? 'scale(.72) ' : '');

  let ry = 0, vel = 0, dragging = false, lastX = 0, visible = true;
  const base = reduceMotion ? 0 : 0.16;
  box.addEventListener('pointerdown', (e) => { dragging = true; lastX = e.clientX; vel = 0; box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', (e) => { if (!dragging) return; const dx = e.clientX - lastX; lastX = e.clientX; vel = dx * 0.35; ry += vel; });
  const end = () => { dragging = false; };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(box);

  const tick = () => {
    if (visible) {
      if (!dragging) { vel *= 0.95; ry += base + vel; }
      ring.style.transform = `${baseTilt()}rotateX(-6deg) rotateY(${ry}deg)`;
      fronts.forEach((f, i) => {
        const ang = ((360 / n) * i + ry) * Math.PI / 180;
        const k = (Math.cos(ang) + 1) / 2; // 1 = facing front
        f.style.filter = `brightness(${0.35 + k * 0.65})`;
      });
    }
    requestAnimationFrame(tick);
  };
  tick();
}

/* ---------- aurora canvas ---------- */
function initAurora(id, interactive) {
  const cv = document.getElementById(id);
  if (!cv) return;
  const ctx = cv.getContext('2d');
  let W = 0, H = 0, visible = true, mx = 0.65, my = 0.4, tmx = mx, tmy = my, colors = [];
  const readColors = () => {
    const cs = getComputedStyle(document.documentElement);
    colors = ['--accent-2', '--accent-3', '--accent', '--accent-2'].map((v) => cs.getPropertyValue(v).trim());
  };
  const resize = () => { const r = cv.getBoundingClientRect(); W = cv.width = Math.max(1, Math.round(r.width / 4)); H = cv.height = Math.max(1, Math.round(r.height / 4)); };
  readColors(); resize();
  addEventListener('resize', resize);
  document.addEventListener('themechange', readColors);
  new IntersectionObserver(([en]) => (visible = en.isIntersecting)).observe(cv);
  if (interactive && !isMobile) addEventListener('pointermove', (e) => { tmx = e.clientX / innerWidth; tmy = e.clientY / innerHeight; });
  const blobs = [
    { x: .75, y: .25, r: .38, sx: .00021, sy: .00017, p: 0 },
    { x: .55, y: .75, r: .32, sx: .00017, sy: .00023, p: 2 },
    { x: .2, y: .45, r: .28, sx: .00025, sy: .00015, p: 4 },
  ];
  const draw = (t) => {
    if (visible) {
      mx += (tmx - mx) * 0.04; my += (tmy - my) * 0.04;
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      blobs.forEach((b, i) => {
        const x = (b.x + Math.sin(t * b.sx + b.p) * 0.12) * W;
        const y = (b.y + Math.cos(t * b.sy + b.p) * 0.14) * H;
        const r = b.r * Math.max(W, H);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, colors[i] + '66'); g.addColorStop(1, colors[i] + '00');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      });
      if (interactive) {
        const x = mx * W, y = my * H, r = 0.22 * Math.max(W, H);
        const g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, colors[3] + '55'); g.addColorStop(1, colors[3] + '00');
        ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      }
      ctx.globalCompositeOperation = 'source-over';
    }
    if (!reduceMotion && !isMobile) requestAnimationFrame(draw);
  };
  requestAnimationFrame(draw);
}

/* ---------- filters ---------- */
function movePill(btn) {
  const pill = $('#filterPill');
  pill.style.width = btn.offsetWidth + 'px';
  pill.style.transform = `translateX(${btn.offsetLeft - 5}px)`;
}
function initFilters() {
  const btns = $$('.filter');
  movePill(btns[0]);
  addEventListener('resize', () => movePill($('.filter.is-active')));
  document.fonts && document.fonts.ready.then(() => movePill($('.filter.is-active')));
  btns.forEach((btn) => btn.addEventListener('click', () => {
    btns.forEach((b) => { b.classList.toggle('is-active', b === btn); b.setAttribute('aria-selected', b === btn); });
    movePill(btn);
    const f = btn.dataset.filter;
    let k = 0;
    $$('.project').forEach((el) => {
      const show = f === 'all' || el.dataset.type === f;
      el.classList.toggle('is-hidden', !show);
      if (show) el.style.setProperty('--i', k++);
      el.style.transform = ''; el.style.filter = '';
    });
    if (lenis) lenis.resize();
  }));
}

/* ---------- modal ---------- */
let lastFocus = null;
function openModal(id) {
  const idx = PROJECTS.findIndex((p) => p.id === id);
  if (idx < 0) return;
  const p = PROJECTS[idx];
  const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const gallery = p.gallery
    ? `<div class="gallery ${p.land ? 'is-land' : ''}" data-lenis-prevent>${p.gallery.map((g, gi) => `<img src="${IMG + g}" alt="${esc(p.title)} screenshot ${gi + 1}" data-lb="${gi}" loading="lazy">`).join('')}</div>`
    : `<div class="gallery" data-lenis-prevent><div class="mock-wrap">${MOCKS[p.visual.mock]()}</div></div>`;

  $('#modalPanel').style.setProperty('--pc', p.color);
  $('#modalContent').innerHTML = `
    <div class="modal__hero">
      ${iconHTML(p)}
      <div class="modal__badges"><span>${esc(p.kind)}</span><span>${p.year}</span><span>${esc(p.platforms)}</span></div>
      <h2 id="modalTitle">${esc(p.title)}</h2>
      <p class="project__tagline">${esc(p.tagline)}</p>
    </div>
    ${gallery}
    <div class="modal__body">
      <div><h4>Overview</h4><p>${esc(p.desc)}</p><h4>Key features</h4><ul class="features">${p.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul></div>
      <div><h4>Highlights</h4>${metricsHTML(p)}<h4>Tech stack</h4>${tagsHTML(p.stack)}${p.repo ? `<div style="margin-top:24px">${repoHTML(p)}</div>` : ''}</div>
    </div>
    <div class="modal__nav">
      <button class="btn btn--ghost" data-goto="${prev.id}"><span class="btn__text" data-text="← ${esc(prev.title)}">← ${esc(prev.title)}</span></button>
      <button class="btn btn--ghost" data-goto="${next.id}"><span class="btn__text" data-text="${esc(next.title)} →">${esc(next.title)} →</span></button>
    </div>`;

  const modal = $('#modal');
  if (modal.hidden) {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('is-locked');
    if (lenis) lenis.stop();
    requestAnimationFrame(() => requestAnimationFrame(() => modal.classList.add('is-open')));
  } else {
    // re-trigger hero intro animation
    modal.classList.remove('is-open'); void modal.offsetWidth; modal.classList.add('is-open');
  }
  $('#modalPanel').scrollTop = 0;
  $('.modal__close').focus({ preventScroll: true });
  $$('[data-lb]', modal).forEach((img) => img.addEventListener('click', () => openLightbox(p, +img.dataset.lb)));
  $$('[data-goto]', modal).forEach((b) => b.addEventListener('click', () => openModal(b.dataset.goto)));
}
function closeModal() {
  const modal = $('#modal');
  if (modal.hidden) return;
  modal.classList.remove('is-open');
  document.body.classList.remove('is-locked');
  if (lenis) lenis.start();
  setTimeout(() => { modal.hidden = true; }, 800);
  if (lastFocus) lastFocus.focus({ preventScroll: true });
}
let lb = { list: [], i: 0 };
function openLightbox(p, i) { lb = { list: p.gallery.map((g) => IMG + g), i }; showLb(); $('#lightbox').hidden = false; }
function showLb() { $('#lightboxImg').src = lb.list[lb.i]; }
function stepLb(d) { lb.i = (lb.i + d + lb.list.length) % lb.list.length; showLb(); }
function closeLb() { $('#lightbox').hidden = true; }
function initModal() {
  document.addEventListener('click', (e) => {
    const opener = e.target.closest('[data-open]');
    if (opener) { openModal(opener.dataset.open); return; }
    if (e.target.closest('[data-close]')) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    const lbOpen = !$('#lightbox').hidden;
    if (e.key === 'Escape') { lbOpen ? closeLb() : closeModal(); }
    if (lbOpen && e.key === 'ArrowRight') stepLb(1);
    if (lbOpen && e.key === 'ArrowLeft') stepLb(-1);
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.project__stage')) { e.preventDefault(); openModal(e.target.dataset.open); }
  });
  $('.lightbox__close').addEventListener('click', closeLb);
  $('.lightbox__prev').addEventListener('click', () => stepLb(-1));
  $('.lightbox__next').addEventListener('click', () => stepLb(1));
  $('#lightbox').addEventListener('click', (e) => { if (e.target.id === 'lightbox') closeLb(); });
}

/* ---------- theme (circular reveal) ---------- */
function initTheme() {
  const btn = $('#themeBtn');
  btn.addEventListener('click', (e) => {
    const root = document.documentElement;
    const cur = root.getAttribute('data-theme') || 'dark';
    const next = cur === 'light' ? 'dark' : 'light';
    const apply = () => {
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (err) {}
      document.dispatchEvent(new Event('themechange'));
    };
    if (!document.startViewTransition || reduceMotion) { apply(); return; }
    const x = e.clientX || innerWidth - 60, y = e.clientY || 40;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    document.startViewTransition(apply).ready.then(() => {
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(.76,0,.24,1)', pseudoElement: '::view-transition-new(root)' });
    });
  });
}

/* ---------- nav ---------- */
function scrollToHash(hash) {
  const t = hash === '#top' ? 0 : document.querySelector(hash);
  if (t === null) return;
  if (lenis) lenis.scrollTo(t, { offset: t === 0 ? 0 : -20, duration: 1.4 });
  else if (t === 0) scrollTo({ top: 0, behavior: 'smooth' });
  else t.scrollIntoView({ behavior: 'smooth' });
}
function initNav() {
  const btn = $('#menuBtn'), menu = $('#mobileMenu');
  const toggle = (open) => {
    menu.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', open);
    document.body.classList.toggle('is-locked', open);
    if (lenis) open ? lenis.stop() : lenis.start();
  };
  btn.addEventListener('click', () => toggle(!menu.classList.contains('is-open')));
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const h = a.getAttribute('href');
    if (h.length < 2) return;
    e.preventDefault();
    if (menu.classList.contains('is-open')) toggle(false);
    scrollToHash(h);
  });
  const links = $$('.nav__links a');
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) links.forEach((l) => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  ['services', 'work', 'skills', 'about', 'faq'].forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });

  // text scramble on hover
  const glyphs = '!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  $$('[data-scramble]').forEach((el) => {
    const orig = el.textContent; let raf = 0;
    el.addEventListener('mouseenter', () => {
      let f = 0; cancelAnimationFrame(raf);
      const run = () => {
        el.textContent = [...orig].map((ch, i) => (i < f / 2 ? ch : ch === ' ' ? ' ' : glyphs[(Math.random() * glyphs.length) | 0])).join('');
        if (f++ < orig.length * 2) raf = requestAnimationFrame(run); else el.textContent = orig;
      };
      run();
    });
  });
}

/* ---------- reveal + counters ---------- */
function initReveal() {
  // stagger siblings
  const groups = new Map();
  $$('[data-anim]').forEach((el) => {
    const k = el.parentElement; const n = groups.get(k) || 0;
    el.style.setProperty('--d', Math.min(n * 0.08, 0.5) + 's'); groups.set(k, n + 1);
  });
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    en.target.classList.add('is-in'); io.unobserve(en.target);
  }), { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  $$('[data-anim], [data-split]').forEach((el) => io.observe(el));

  const cio = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (!en.isIntersecting) return;
    const el = en.target, to = +el.dataset.count, t0 = performance.now(), dur = 1600;
    const tick = (t) => { const k = Math.min(1, (t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 4))); if (k < 1) requestAnimationFrame(tick); };
    requestAnimationFrame(tick); cio.unobserve(el);
  }), { threshold: 0.6 });
  $$('[data-count]').forEach((el) => cio.observe(el));
}

/* ---------- statement words ---------- */
let statementWords = [];
function initStatement() {
  const el = $('#statement');
  const wrap = (node) => [...node.childNodes].forEach((n) => {
    if (n.nodeType === 3) {
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach((w) => {
        if (!w) return;
        if (/^\s+$/.test(w)) frag.appendChild(document.createTextNode(w));
        else { const s = document.createElement('span'); s.className = 'w'; s.textContent = w; frag.appendChild(s); }
      });
      n.replaceWith(frag);
    } else if (n.nodeType === 1) wrap(n);
  });
  wrap(el);
  statementWords = $$('.w', el);
  if (reduceMotion || isPreview) statementWords.forEach((w) => w.classList.add('on'));
}

/* ---------- master scroll loop ---------- */
function initScrollFX() {
  const nav = $('#nav'), bar = $('#progress'), menu = $('#mobileMenu');
  const statement = $('#statement'), pline = $('#processLine'), process = $('.process');
  const marquee = $('#marqueeTrack'), heroCopy = $('.hero__copy'), heroVis = $('#heroVisual');
  const giant = $('.footer-giant');
  let lastY = scrollY, mqX = 0, mqHalf = 0, vel = 0;
  const measure = () => { mqHalf = marquee.scrollWidth / 2; };
  measure(); addEventListener('resize', measure); document.fonts && document.fonts.ready.then(measure);
  const desktop = () => innerWidth > 1100;

  const frame = () => {
    const y = scrollY, vh = innerHeight, dy = y - lastY;
    // nav + progress
    nav.classList.toggle('is-hidden', y > 500 && dy > 0 && !menu.classList.contains('is-open'));
    const h = document.documentElement.scrollHeight - vh;
    bar.style.transform = `scaleX(${h > 0 ? y / h : 0})`;

    // velocity marquee
    vel += (dy - vel) * 0.12;
    if (!reduceMotion && mqHalf) {
      mqX -= 0.6 + Math.abs(vel) * 0.25;
      if (mqX <= -mqHalf) mqX += mqHalf;
      marquee.style.transform = `translate3d(${mqX}px,0,0) skewX(${clamp(-vel * 0.25, -12, 12)}deg)`;
    }

    // hero exit
    if (y < vh * 1.2 && !reduceMotion) {
      const p = clamp(y / vh, 0, 1);
      heroCopy.style.transform = `translate3d(0,${p * -80}px,0)`;
      heroCopy.style.opacity = 1 - p * 0.9;
      heroVis.style.transform = `translate3d(0,${p * 60}px,0) scale(${1 - p * 0.12})`;
      heroVis.style.opacity = 1 - p * 0.8;
    }

    // statement word light-up
    if (statementWords.length && !reduceMotion && !isPreview) {
      const r = statement.getBoundingClientRect();
      if (r.bottom > 0 && r.top < vh) {
        const k = clamp((vh * 0.85 - r.top) / (r.height + vh * 0.3), 0, 1);
        const n = Math.round(k * statementWords.length);
        statementWords.forEach((w, i) => w.classList.toggle('on', i < n));
      }
    }

    // process line
    if (pline) {
      const r = process.getBoundingClientRect();
      pline.style.transform = `scaleX(${clamp((vh * 0.85 - r.top) / (r.height * 0.9), 0, 1)})`;
    }

    // stacking project cards
    if (desktop() && !reduceMotion) {
      const cards = $$('.project:not(.is-hidden)');
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) { card.style.transform = ''; card.style.filter = ''; return; }
        const nr = next.getBoundingClientRect();
        const stickTop = 96 + (i + 1) * 16;
        const p = clamp((vh - nr.top) / (vh - stickTop), 0, 1);
        card.style.transform = `scale(${1 - p * 0.06})`;
        card.style.filter = `brightness(${1 - p * 0.45})`;
      });
    }

    // giant footer word
    if (giant) {
      const r = giant.getBoundingClientRect();
      if (r.top < vh) giant.style.transform = `translate3d(0,${clamp((r.top - vh) * -0.15, -80, 0) * -1}px,0)`;
    }

    lastY = y;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

/* ---------- pointer effects ---------- */
function initPointer() {
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest && e.target.closest('.glow-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty('--mx', e.clientX - r.left + 'px');
    card.style.setProperty('--my', e.clientY - r.top + 'px');
  });
  if (!finePointer || reduceMotion) return;

  document.documentElement.classList.add('has-cursor');
  const cursor = $('.cursor'), dot = $('.cursor__dot'), ring = $('.cursor__ring');
  let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; dot.style.transform = `translate(${mx}px,${my}px)`; });
  (function loop() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(loop); })();
  document.addEventListener('pointerover', (e) => {
    const v = e.target.closest('[data-cursor="view"]');
    const h = e.target.closest('a, button, summary, .filter, .carousel');
    cursor.classList.toggle('is-view', !!v);
    cursor.classList.toggle('is-hover', !v && !!h);
  });

  // magnetic
  document.addEventListener('pointermove', (e) => {
    $$('[data-magnetic]').forEach((el) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const near = Math.abs(dx) < r.width / 2 + 30 && Math.abs(dy) < r.height / 2 + 30;
      el.style.transform = near ? `translate(${dx * 0.2}px, ${dy * 0.28}px)` : '';
    });
  });

  // portrait 3D tilt
  const portrait = $('#portrait'), frame = $('.portrait__frame');
  portrait.addEventListener('pointermove', (e) => {
    const r = portrait.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    frame.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg)`;
  });
  portrait.addEventListener('pointerleave', () => (frame.style.transform = ''));

  // hero chip parallax
  const chips = $$('#heroVisual [data-depth]');
  addEventListener('pointermove', (e) => {
    if (scrollY > innerHeight) return;
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    chips.forEach((el) => { const d = +el.dataset.depth; el.style.transform = `translate(${x * d}px, ${y * d}px)`; });
  });
}

/* ---------- misc ---------- */
function initMisc() {
  const btn = $('#copyEmail');
  btn.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(PROFILE.email); btn.textContent = 'Copied ✓'; } catch (e) { btn.textContent = PROFILE.email; }
    setTimeout(() => (btn.textContent = 'Copy email'), 2000);
  });
  const t = $('#localTime');
  const tick = () => {
    try { t.textContent = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: PROFILE.timeZone }) + ' local'; }
    catch (e) { t.textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
  };
  tick(); setInterval(tick, 30000);
}

function initLenis() {
  if (reduceMotion || isMobile || typeof window.Lenis !== 'function') return;
  lenis = new window.Lenis({ lerp: 0.085, smoothWheel: true, wheelMultiplier: 1 });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
}

/* ---------- loader ---------- */
function runLoader(done) {
  const loader = $('#loader'), count = $('#loaderCount'), bar = $('#loaderBar');
  if (lenis) lenis.stop();
  const dur = reduceMotion ? 100 : 1700, t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    count.textContent = String(Math.round(e * 100)).padStart(3, '0');
    bar.style.width = e * 100 + '%';
    if (k < 1) requestAnimationFrame(step);
    else finish();
  };
  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    count.textContent = '100'; bar.style.width = '100%';
    loader.classList.add('is-done');
    if (lenis) lenis.start();
    setTimeout(done, 350);
    setTimeout(() => loader.remove(), 1400);
  };
  setTimeout(finish, 3500); // failsafe if animation frames are throttled
  requestAnimationFrame(step);
}

/* ---------- boot ---------- */
function boot() {
  applyProfile();
  splitText();
  renderProjects();
  renderLogos();
  initCarousel();
  initAurora('aurora', true);
  initAurora('aurora2', false);
  initFilters();
  initModal();
  initTheme();
  initLenis();
  initNav();
  initStatement();
  initScrollFX();
  initPointer();
  initMisc();

  if (isPreview) {
    document.documentElement.classList.add('preview');
    $('#loader').remove();
    $$('[data-anim], [data-split]').forEach((el) => el.classList.add('is-in'));
    $$('[data-count]').forEach((el) => (el.textContent = el.dataset.count));
    const m = location.search.match(/[?&]open=(\w+)/);
    if (m) openModal(m[1]);
    if (/[?&]light\b/.test(location.search)) document.documentElement.setAttribute('data-theme', 'light');
  } else {
    runLoader(initReveal);
  }
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
