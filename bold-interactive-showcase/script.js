// Bold Interactive Showcase Controller — Verified Software Resume Data
const SHOWCASE_DATA = {
  examarena: {
    badge: 'FLUTTER · DART · RIVERPOD · SQLITE · MATERIAL 3',
    desc: 'Offline-first bilingual (English & Tamil) CBT exam simulator covering 17 Indian competitive exam blueprints with auto-locking sectional timers, TCS iON palette, and analytics.',
    url: 'https://github.com/whiteknight-spec/exam_arena_cbt',
    urlLabel: 'GitHub ↗',
    cards: [
      { kicker: 'BLUEPRINTS', title: '17 Exam Engines', body: 'Authentic section structures & bilingual EN / தமிழ் toggle.', tag: 'Material 3' },
      { kicker: 'FLAGSHIP BUILD', title: 'ExamArena CBT', body: 'Auto-locking sectional timers & TCS iON question status palette.', tag: 'Riverpod State' },
      { kicker: 'PERSISTENCE', title: 'SQLite Analytics', body: 'Offline attempt history, scoring accuracy, and question review.', tag: 'Offline-First' }
    ]
  },
  vision: {
    badge: 'PYTHON · OPENCV · NUMPY · 64-BIT pHASH',
    desc: 'Real-time touchless face detection & automated attendance logging using OpenCV Haar Cascades and 2D DCT perceptual hashing with Hamming-distance duplicate prevention.',
    url: 'https://github.com/whiteknight-spec/ai-attendance-system',
    urlLabel: 'GitHub ↗',
    cards: [
      { kicker: 'DETECTION', title: 'Haar Cascades', body: 'Live camera frame capture & real-time face localization.', tag: 'OpenCV' },
      { kicker: 'CORE ALGORITHM', title: '2D DCT pHash', body: '64-bit perceptual image fingerprinting via cv2.dct & NumPy.', tag: 'Hamming Guard' },
      { kicker: 'AUTOMATION', title: 'Duplicate Block', body: 'Prevents repeated check-in entries automatically during sessions.', tag: 'Python Pipeline' }
    ]
  },
  vibeforge: {
    badge: 'FLUTTER · DART · BLoC · GOROUTER · HIVE · FL_CHART',
    desc: 'Cross-platform Android habit and fitness tracker powered by BLoC architecture, GoRouter navigation, Hive offline storage, secure local storage, fl_chart trends, and release APK builds.',
    url: 'https://github.com/whiteknight-spec/vibeforge',
    urlLabel: 'GitHub ↗',
    cards: [
      { kicker: 'ARCHITECTURE', title: 'BLoC & GoRouter', body: 'Predictable event-driven states and declarative mobile routes.', tag: 'Flutter · Dart' },
      { kicker: 'FLAGSHIP BUILD', title: 'VibeForge', body: 'Hive offline storage, encrypted local keys, and fl_chart graphs.', tag: 'Android APK Live' },
      { kicker: 'DISTRIBUTION', title: 'Signed Releases', body: 'Downloadable production Android APKs published on GitHub Releases.', tag: 'Offline-First' }
    ]
  },
  editions: {
    badge: 'HTML5 · CSS3 · TAILWIND CSS · JAVASCRIPT (ES6+)',
    desc: 'Eight custom responsive developer portfolio websites spanning Signature Bento, Archival, Classic, Bold Showcase, Brutalist, Editorial, Split, and Unfold Dark.',
    url: 'https://whiteknight-spec.github.io/portfolio-editions/',
    urlLabel: 'All 8 Sites ↗',
    cards: [
      { kicker: 'TYPOGRAPHY', title: '8 Distinct Styles', body: 'Bento, Archival, Classic, Showcase, Punk, Magazine, Split & Dark.', tag: 'Custom CSS3' },
      { kicker: 'LIVE GALLERY', title: 'Portfolio Editions', body: 'Responsive across mobile & desktop with zero dead links.', tag: 'Pages & Vercel' },
      { kicker: 'INTERACTION', title: 'Vanilla ES6+ UI', body: 'Fast zero-bloat DOM state, theme toggles, and ATS PDF bundles.', tag: 'Tailwind + HTML5' }
    ]
  },
  ampper: {
    badge: 'FEB 2025 – MAY 2025 · COIMBATORE, INDIA',
    desc: 'Production & Quality Control Intern at Ampper Controls and Automation: managed end-to-end execution of an industrial hollow-block printing automation panel project.',
    url: '../assets/Keerthivasan_Resume.pdf',
    urlLabel: 'Resume PDF ↓',
    cards: [
      { kicker: 'PANEL BUILD', title: 'Control Assembly', body: 'Hollow-block printing automation panel layout & structured wiring.', tag: 'Ampper Controls' },
      { kicker: 'INTERNSHIP', title: 'Production & QA', body: 'Continuity verification, fault checks, and functional panel testing.', tag: 'Feb – May 2025' },
      { kicker: 'DELIVERY', title: 'Dispatch Sign-Off', body: 'Verified safety & operational readiness prior to customer dispatch.', tag: 'B.E. EEE ’25' }
    ]
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const rows = Array.from(document.querySelectorAll('.work-row'));
  const badgeEl = document.getElementById('inspectorBadge');
  const descEl = document.getElementById('inspectorDesc');
  const linkEl = document.getElementById('inspectorLiveLink');
  const floatingCards = document.getElementById('floatingCards');

  const cardEls = [
    {
      kicker: document.getElementById('cardLeftKicker'),
      title: document.getElementById('cardLeftTitle'),
      body: document.getElementById('cardLeftBody'),
      tag: document.getElementById('cardLeftTag')
    },
    {
      kicker: document.getElementById('cardCenterKicker'),
      title: document.getElementById('cardCenterTitle'),
      body: document.getElementById('cardCenterBody'),
      tag: document.getElementById('cardCenterTag')
    },
    {
      kicker: document.getElementById('cardRightKicker'),
      title: document.getElementById('cardRightTitle'),
      body: document.getElementById('cardRightBody'),
      tag: document.getElementById('cardRightTag')
    }
  ];

  function activateWork(key) {
    const item = SHOWCASE_DATA[key];
    if (!item) return;

    rows.forEach((row) => {
      const match = row.getAttribute('data-key') === key;
      row.classList.toggle('is-active', match);
      row.setAttribute('aria-selected', match ? 'true' : 'false');
    });

    badgeEl.textContent = item.badge;
    descEl.textContent = item.desc;
    linkEl.href = item.url;
    linkEl.textContent = item.urlLabel;

    item.cards.forEach((cardData, i) => {
      cardEls[i].kicker.textContent = cardData.kicker;
      cardEls[i].title.textContent = cardData.title;
      cardEls[i].body.textContent = cardData.body;
      cardEls[i].tag.textContent = cardData.tag;
    });

    if (floatingCards) {
      floatingCards.style.transform = 'scale(1.015)';
      window.setTimeout(() => {
        floatingCards.style.transform = 'scale(1)';
      }, 150);
    }
  }

  rows.forEach((row) => {
    const key = row.getAttribute('data-key');
    row.addEventListener('mouseenter', () => activateWork(key));
    row.addEventListener('click', () => activateWork(key));
    row.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        activateWork(key);
      }
    });
  });

  // Drawer modal handlers
  const drawer = document.getElementById('aboutDrawer');
  const openBtns = [
    document.getElementById('openAboutDrawer'),
    document.getElementById('openWorkModalBtn'),
    document.getElementById('openContactBtn')
  ].filter(Boolean);
  const closeBtn = document.getElementById('closeDrawerBtn');
  const copyBtn = document.getElementById('copyEmailBtn');

  function openDrawer() {
    if (!drawer) return;
    drawer.hidden = false;
    closeBtn?.focus();
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.hidden = true;
  }

  openBtns.forEach((btn) => btn.addEventListener('click', openDrawer));
  closeBtn?.addEventListener('click', closeDrawer);
  drawer?.addEventListener('click', (e) => {
    if (e.target === drawer) closeDrawer();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer && !drawer.hidden) closeDrawer();
  });

  copyBtn?.addEventListener('click', async () => {
    const original = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText('keerthivasan.swe@gmail.com');
      copyBtn.textContent = 'Copied ✓';
    } catch {
      copyBtn.textContent = 'keerthivasan.swe@gmail.com';
    }
    window.setTimeout(() => {
      copyBtn.textContent = original;
    }, 1800);
  });
});
