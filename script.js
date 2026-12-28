(() => {
  'use strict';

  const GITHUB_USERNAME = 'Himanshur-debug';
  const CONTACT_EMAIL = 'himanshu.rattan01@gmail.com';
  const GH_CACHE_KEY = 'himanshu-gh-telemetry-v3';
  const GH_LEGACY_CACHE_KEY = 'himanshu-gh-telemetry-v2';
  const GH_BACKOFF_KEY = 'himanshu-gh-backoff-until';
  const VIEW_MODE_KEY = 'himanshu-projects-view';
  const THEME_KEY = 'himanshu-theme';
  const LUME_MODULE_PATH = './assets/lume-scenes.js?v=11';
  const GH_CACHE_TTL_MS = 15 * 60 * 1000;
  const GH_FETCH_TIMEOUT_MS = 7000;
  const GH_BACKOFF_MIN_MS = 60 * 1000;
  const GH_BACKOFF_MAX_MS = 60 * 60 * 1000;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const NOTICE_WEBGL_UNAVAILABLE = "3D view isn't available on this device — showing Grid View.";
  const NOTICE_CONTEXT_LOST = '3D view paused for performance — switched to Grid View.';

  const UTC_MONTH_YEAR_FMT = new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });

  /* ------------------------------------------------------------------------
   * Safe Storage, URL, Keying & Telemetry Helpers
   * ---------------------------------------------------------------------- */
  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or SecurityError in sandboxed contexts
    }
  }

  function safeStorageRemove(key) {
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore storage quota or SecurityError in sandboxed contexts
    }
  }

  function safeHttpsUrl(rawUrl, requiredHost) {
    if (typeof rawUrl !== 'string' || !rawUrl.trim()) return null;
    try {
      const parsed = new URL(rawUrl);
      if (parsed.protocol !== 'https:') return null;
      if (parsed.username !== '' || parsed.password !== '') return null;
      if (parsed.port !== '') return null;
      if (requiredHost && parsed.hostname !== requiredHost) return null;
      return parsed.href;
    } catch {
      return null;
    }
  }

  function extractRepoKey(repoUrl) {
    const valid = safeHttpsUrl(repoUrl, 'github.com');
    if (!valid) return null;
    try {
      const parts = new URL(valid).pathname.split('/').filter(Boolean);
      if (parts.length !== 2) return null;
      const slug = parts[1].replace(/\.git$/i, '').toLowerCase();
      if (!slug || slug === '__proto__' || slug === 'constructor' || slug === 'prototype') {
        return null;
      }
      return slug;
    } catch {
      return null;
    }
  }

  function formatTelemetryDate(isoString) {
    if (typeof isoString !== 'string' || !isoString.trim()) return null;
    const date = new Date(isoString);
    if (Number.isNaN(date.getTime())) return null;
    return UTC_MONTH_YEAR_FMT.format(date);
  }

  function toNonNegInt(val) {
    if (typeof val !== 'number' || !Number.isFinite(val) || val < 0) return null;
    return Math.floor(val);
  }

  function isValidIsoDate(val) {
    return typeof val === 'string' && val.trim().length > 0 && !Number.isNaN(Date.parse(val));
  }

  function isOwnedGitHubUrl(rawUrl) {
    const valid = safeHttpsUrl(rawUrl, 'github.com');
    if (!valid) return null;
    try {
      const pathname = new URL(valid).pathname.toLowerCase();
      if (!pathname.startsWith(`/${GITHUB_USERNAME.toLowerCase()}/`)) return null;
      return valid;
    } catch {
      return null;
    }
  }

  function clampBackoffMs(resetHeaderValue, nowMs = Date.now(), retryAfterHeaderValue = '') {
    let deltaMs = GH_CACHE_TTL_MS;
    const retryRaw = String(retryAfterHeaderValue ?? '').trim();
    const retrySec = retryRaw !== '' ? Number(retryRaw) : Number.NaN;
    if (Number.isFinite(retrySec) && retrySec > 0) {
      deltaMs = retrySec * 1000;
    } else {
      const resetSec = Number(resetHeaderValue);
      if (Number.isFinite(resetSec) && resetSec > 0) {
        deltaMs = resetSec * 1000 - nowMs;
      }
    }
    if (!Number.isFinite(deltaMs)) return GH_BACKOFF_MIN_MS;
    return Math.min(GH_BACKOFF_MAX_MS, Math.max(GH_BACKOFF_MIN_MS, Math.round(deltaMs)));
  }

  function normalizeTelemetryEntry(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const url = safeHttpsUrl(raw.url || raw.html_url, 'github.com');
    if (!url) return null;
    const stars = toNonNegInt(raw.stars ?? raw.stargazers_count ?? 0);
    const forks = toNonNegInt(raw.forks ?? raw.forks_count ?? 0);
    if (stars === null || forks === null) return null;
    const langRaw = raw.language;
    const language = typeof langRaw === 'string' && langRaw.trim() ? langRaw.trim() : null;
    const pushedRaw = raw.pushedAt ?? raw.pushed_at ?? raw.updated_at ?? null;
    const pushedAt = isValidIsoDate(pushedRaw) ? pushedRaw : null;
    return { stars, language, pushedAt, forks, url };
  }

  function buildTelemetryMap(rawTelemetry) {
    const map = Object.create(null);
    if (!rawTelemetry || typeof rawTelemetry !== 'object' || Array.isArray(rawTelemetry)) {
      return map;
    }
    Object.keys(rawTelemetry).forEach((rawKey) => {
      if (rawKey === '__proto__' || rawKey === 'constructor' || rawKey === 'prototype') return;
      const entry = normalizeTelemetryEntry(rawTelemetry[rawKey]);
      if (!entry) return;
      const canonicalKey = extractRepoKey(entry.url);
      if (!canonicalKey) return;
      map[canonicalKey] = entry;
    });
    return map;
  }

  function buildTelemetryMapFromRepos(repos) {
    const map = Object.create(null);
    if (!Array.isArray(repos)) return map;
    repos.forEach((repo) => {
      const entry = normalizeTelemetryEntry(repo);
      if (!entry) return;
      const key = extractRepoKey(entry.url);
      if (!key) return;
      map[key] = entry;
    });
    return map;
  }

  function validateTelemetryCache(parsed) {
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    if (typeof parsed.expiresAt !== 'number' || !Number.isFinite(parsed.expiresAt) || parsed.expiresAt < 0) {
      return null;
    }
    const rawData = parsed.data;
    if (!rawData || typeof rawData !== 'object' || Array.isArray(rawData)) return null;

    const publicRepos = toNonNegInt(rawData.public_repos);
    const followers = toNonNegInt(rawData.followers);
    const following = toNonNegInt(rawData.following);
    if (publicRepos === null || followers === null || following === null) return null;

    if (!Array.isArray(rawData.repos)) return null;
    const repos = [];
    for (const r of rawData.repos) {
      if (!r || typeof r !== 'object') return null;
      const htmlUrl = isOwnedGitHubUrl(r.html_url);
      if (!htmlUrl || typeof r.name !== 'string' || !r.name.trim()) return null;
      repos.push({
        name: r.name.trim(),
        description: typeof r.description === 'string' ? r.description : '',
        language: typeof r.language === 'string' && r.language.trim() ? r.language.trim() : null,
        html_url: htmlUrl,
        pushed_at: isValidIsoDate(r.pushed_at) ? r.pushed_at : null
      });
    }

    if (!rawData.languages || typeof rawData.languages !== 'object' || Array.isArray(rawData.languages)) {
      return null;
    }
    const languages = Object.create(null);
    for (const lang of Object.keys(rawData.languages)) {
      if (lang === '__proto__' || lang === 'constructor' || lang === 'prototype') continue;
      const count = toNonNegInt(rawData.languages[lang]);
      if (count !== null && count > 0) {
        languages[lang] = count;
      }
    }

    const telemetry = buildTelemetryMap(parsed.telemetry ?? rawData.telemetry);
    return {
      expiresAt: parsed.expiresAt,
      data: {
        public_repos: publicRepos,
        followers,
        following,
        repos,
        languages
      },
      telemetry
    };
  }

  function createArrowIcon(size) {
    const svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '2.2');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M7 17L17 7M7 7h10v10');
    svg.appendChild(path);
    return svg;
  }

  let cachedWebglSupport = null;
  function detectWebGLSupport() {
    if (cachedWebglSupport !== null) return cachedWebglSupport;
    try {
      const canvas = document.createElement('canvas');
      if (!canvas || typeof canvas.getContext !== 'function') {
        cachedWebglSupport = false;
        return false;
      }
      const gl =
        canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('experimental-webgl');
      cachedWebglSupport = Boolean(gl);
    } catch {
      cachedWebglSupport = false;
    }
    return cachedWebglSupport;
  }

  function readSavedViewMode() {
    const saved = safeStorageGet(VIEW_MODE_KEY);
    return saved === '3d' || saved === 'grid' ? saved : null;
  }

  /* ------------------------------------------------------------------------
   * Curated Project Catalog (synced with latest upgraded GitHub repositories)
   * ---------------------------------------------------------------------- */
  const PROJECTS = [
    {
      id: 'nexus-events',
      title: 'NexusEvents — Full-Stack Event Platform',
      category: 'fullstack',
      categoryLabel: 'Full-Stack Platform',
      featured: true,
      summary:
        'Security-hardened event discovery, ticketing, and host studio built with Spring Boot 3 (Java 21) and React 19 + Vite 7, featuring JWT RBAC, Stripe PaymentIntents, and pessimistic inventory locking.',
      repoUrl: 'https://github.com/Himanshur-debug/Nexus-Events',
      tags: ['Java 21', 'Spring Boot 3', 'React 19', 'Vite 7', 'TanStack Query', 'MySQL', 'Stripe', 'JWT', 'Cloudinary'],
      highlights: [
        'Multi-role RBAC across Customer, Host Studio, and Admin Console backed by stateless JWT authentication and centralized validation.',
        'Supports both instant $0 registration and paid ticket tiers via Stripe PaymentIntents with pessimistic DB locking to prevent overselling.',
        'Host Studio includes event lifecycle management, inline ticket tier controls, Cloudinary galleries (5 MB MIME-validated), and formula-safe CSV exports.',
        'Verified with JUnit 5 + H2-backed Spring Boot MockMvc integration tests and SpringDoc OpenAPI (Swagger) docs.'
      ]
    },
    {
      id: 'sys-monitor',
      title: 'Monitoring System — C++ / Qt / TLS WebSockets',
      category: 'systems',
      categoryLabel: 'C++ Systems & Qt Desktop',
      featured: true,
      summary:
        'Async TLS WebSocket (wss://) client-server telemetry suite built with Boost.Beast, OpenSSL, and MySQL — paired with dark-themed Qt5/Qt6 ServerUI and ClientUI dashboards.',
      repoUrl: 'https://github.com/Himanshur-debug/Monitoring-System',
      tags: ['C++', 'Boost.Asio / Beast', 'OpenSSL (wss://)', 'Qt5 / Qt6', 'QtCharts', 'MySQL', 'CMake', 'Linux'],
      highlights: [
        'Async TLS WebSocket server with constant-time authentication, strict JSON/metric validation, connection limits, and prepared MySQL statements with auto-reconnect.',
        'Linux telemetry agent reads /proc and /sys directly (zero shell spawning) with strict TLS certificate + hostname verification and exponential-backoff reconnects.',
        'Dark-themed Qt ServerUI delivers live fleet overview cards (>=70% warning / >=90% critical), real-time QtCharts time-series plots, searchable Data Explorer with safe CSV export, and live logs.',
        'Supports both full Qt desktop builds and headless CLI builds (-DMONITOR_BUILD_UI=OFF).'
      ]
    },
    {
      id: 'chat-cli-sp',
      title: 'ChatCLI-SP — Hardened C++17 Chat & TUI',
      category: 'systems',
      categoryLabel: 'C++17 Networking & TUI',
      featured: true,
      summary:
        'Zero-dependency event-driven network chat using non-blocking POSIX poll(), a 6-byte framed protocol, optional HMAC-SHA256 room auth, DoS defenses, and a raw-mode Terminal UI (TUI).',
      repoUrl: 'https://github.com/Himanshur-debug/ChatCLI-SP-',
      tags: ['C++17', 'POSIX poll()', 'HMAC-SHA256', 'Terminal UI', 'IPv4/IPv6', 'ASan / UBSan'],
      highlights: [
        'Single-threaded non-blocking poll() I/O multiplexing with a 6-byte big-endian framed protocol and zero external libraries.',
        'Challenge-response HMAC-SHA256 authentication (32-byte OS CSPRNG nonce, constant-time verification, secret zeroization) plus Slowloris timeout, token-bucket rate limiter, and 64 KiB write queue caps.',
        'Strips ANSI CSI/OSC escapes and Unicode BiDi overrides across server and client; ships a raw-mode alternate-screen TUI with word-wrapping, command history, and SIGWINCH resize.',
        'Verified with NIST FIPS 180-4 SHA-256 & RFC 4231 HMAC-SHA256 unit vectors, PTY TUI integration tests, and AddressSanitizer + UndefinedBehaviorSanitizer.'
      ]
    },
    {
      id: 'travel-go',
      title: 'TravelGO 2.0 — Cross-Platform Flutter App',
      category: 'web-mobile',
      categoryLabel: 'Flutter (Android & iOS)',
      featured: true,
      summary:
        'Complete architectural and security overhaul into a Flutter 3.50 / Dart 3.14 (Android + iOS) travel planner with Riverpod, Material 3 animations, and OWASP MASVS security hardening.',
      repoUrl: 'https://github.com/Himanshur-debug/Travel_planner_init',
      tags: ['Flutter', 'Dart', 'Riverpod', 'Material 3', 'OWASP MASVS', 'PBKDF2-HMAC-SHA256', 'Keystore / Keychain'],
      highlights: [
        'OWASP MASVS security stack: salted PBKDF2-HMAC-SHA256 (100k iterations), hardware-backed Android Keystore / iOS Keychain vault, brute-force exponential lockout, Vault PIN, and Android FLAG_SECURE.',
        'Replaced legacy JS eval with a Zero-Eval SafeExpressionEvaluator calculator offering 1-tap "Log as Trip Expense" and multi-currency (INR, USD, EUR, GBP, JPY) animated budget charts.',
        'Editorial Light/Dark Material 3 UI with staggered spring entrances, 2-column travel journal checklists, and safe native Google Maps / Apple Maps nearby discovery.',
        'Backed by unit, widget, security-crypto, and high-DPI golden screenshot test suites.'
      ]
    },
    {
      id: 'mail-validator',
      title: 'Mail Validator — Hardened Email Diagnostics',
      category: 'web-mobile',
      categoryLabel: 'Frontend Security & Web',
      featured: false,
      summary:
        'Security-hardened email diagnostics web app combining client-side syntax, typo, role-account, and disposable-domain checks with optional live API validation and XSS-safe DOM rendering.',
      repoUrl: 'https://github.com/Himanshur-debug/Mail_Validator',
      tags: ['JavaScript', 'HTML5', 'CSS3', 'XSS-Safe DOM', 'AbortController', 'REST API'],
      highlights: [
        'Eliminated hardcoded client API credentials and replaced innerHTML concatenation with safe document.createElement / textContent DOM rendering.',
        'Works standalone with client-side syntax, common domain-typo, role-account, and disposable-domain diagnostics before optional API calls.',
        'Hardened reliability with AbortController request timeouts, duplicate-submit guards, and URLSearchParams encoding.'
      ]
    },
    {
      id: 'banking-system-cpp',
      title: 'Banking System Engine (C++)',
      category: 'systems',
      categoryLabel: 'C++ OOP & Persistence',
      featured: false,
      summary:
        'Console banking simulation in C++ supporting account creation, balance inquiries, deposits, withdrawals, account closure, and file-based data persistence.',
      repoUrl: 'https://github.com/Himanshur-debug/Banking_System_CPP',
      tags: ['C++', 'OOP', 'File I/O', 'Console Application'],
      highlights: [
        'Full account lifecycle management with validated transaction operations.',
        'Structured file I/O persistence ensures account balances survive across application runs.',
        'Clean modular C++ class architecture designed for clarity and extensibility.'
      ]
    },
    {
      id: 'task-planner-shell',
      title: 'Task-Planner & ShellPractice',
      category: 'systems',
      categoryLabel: 'CLI & Linux Automation',
      featured: false,
      summary:
        'Command-line task tracking workflow paired with structured Bash/Shell scripting utilities built for fast terminal productivity on Linux.',
      repoUrl: 'https://github.com/Himanshur-debug/Task-Planner',
      tags: ['Shell', 'Bash', 'Linux', 'CLI Productivity'],
      highlights: [
        'Lightweight terminal-native task tracking with minimal overhead.',
        'Demonstrates clean shell scripting patterns, control flow, and automation habits.'
      ]
    },
    {
      id: 'tic-tac-toe-cpp',
      title: 'Tic-Tac-Toe Engine (C++)',
      category: 'systems',
      categoryLabel: 'C++ Logic & Game Loop',
      featured: false,
      summary:
        'Two-player console Tic-Tac-Toe implementation featuring input validation, dynamic 3x3 board rendering, and deterministic win/draw detection.',
      repoUrl: 'https://github.com/Himanshur-debug/Tic_Tac_Toe_Cpp',
      tags: ['C++', 'Game Loop', 'CLI'],
      highlights: [
        'Prevents invalid or occupied cell moves with clear turn-by-turn feedback.',
        'Checks rows, columns, diagonals, and draw conditions cleanly after every turn.'
      ]
    }
  ];

  const FALLBACK_TELEMETRY = buildTelemetryMap({
    'nexus-events': {
      stars: 0,
      language: 'Java',
      pushedAt: '2026-12-20T00:00:00Z',
      forks: 0,
      url: 'https://github.com/Himanshur-debug/Nexus-Events'
    },
    'monitoring-system': {
      stars: 0,
      language: 'C++',
      pushedAt: '2026-12-22T07:31:38Z',
      forks: 0,
      url: 'https://github.com/Himanshur-debug/Monitoring-System'
    },
    'chatcli-sp-': {
      stars: 0,
      language: 'C++',
      pushedAt: '2026-12-22T06:36:42Z',
      forks: 0,
      url: 'https://github.com/Himanshur-debug/ChatCLI-SP-'
    },
    'travel_planner_init': {
      stars: 0,
      language: 'Dart',
      pushedAt: '2026-12-22T21:45:47Z',
      forks: 0,
      url: 'https://github.com/Himanshur-debug/Travel_planner_init'
    },
    'mail_validator': {
      stars: 0,
      language: 'JavaScript',
      pushedAt: null,
      forks: 0,
      url: 'https://github.com/Himanshur-debug/Mail_Validator'
    },
    'banking_system_cpp': {
      stars: 0,
      language: 'C++',
      pushedAt: null,
      forks: 0,
      url: 'https://github.com/Himanshur-debug/Banking_System_CPP'
    },
    'task-planner': {
      stars: 0,
      language: 'Shell',
      pushedAt: null,
      forks: 0,
      url: 'https://github.com/Himanshur-debug/Task-Planner'
    },
    'tic_tac_toe_cpp': {
      stars: 0,
      language: 'C++',
      pushedAt: null,
      forks: 0,
      url: 'https://github.com/Himanshur-debug/Tic_Tac_Toe_Cpp'
    }
  });

  const LANG_COLORS = {
    'C++': '#00599C',
    'C#': '#239120',
    Dart: '#0175C2',
    JavaScript: '#F59E0B',
    TypeScript: '#3178C6',
    Java: '#EA580C',
    Python: '#3572A5',
    Shell: '#10B981',
    HTML: '#E34F26',
    CSS: '#38BDF8',
    Other: '#64748B'
  };

  function getLangColor(lang) {
    return typeof lang === 'string' && Object.prototype.hasOwnProperty.call(LANG_COLORS, lang)
      ? LANG_COLORS[lang]
      : LANG_COLORS.Other;
  }

  /* ------------------------------------------------------------------------
   * Breakpoints, Motion Preference & Unified State
   * ---------------------------------------------------------------------- */
  const root = document.documentElement;
  const desktopMq = window.matchMedia('(min-width: 721px)');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const coarsePointerQuery =
    typeof window.matchMedia === 'function'
      ? window.matchMedia('(pointer: coarse)')
      : { matches: false };

  const savedViewPref = readSavedViewMode();
  const initialWebglOk = detectWebGLSupport();

  const state = {
    filter: 'all',
    filteredProjects: PROJECTS.slice(),
    savedViewPref,
    webglOk: initialWebglOk,
    contextLost: false,
    viewMode:
      initialWebglOk && !reducedMotionQuery.matches
        ? savedViewPref ?? (desktopMq.matches ? '3d' : 'grid')
        : 'grid',
    telemetryMap: FALLBACK_TELEMETRY,
    projectsNearViewport: !('IntersectionObserver' in window),
    carouselMounted: false,
    carouselIntersecting: !('IntersectionObserver' in window),
    modalOpen: false,
    activeModalProjectId: null,
    activeModalExpId: null,
    activeIndex: 0,
    carouselMountGen: 0,
    lumeModule: null,
    lumeModulePromise: null,
    lumeLoadFailed: false,
    noticeRaf: null
  };

  /* ------------------------------------------------------------------------
   * Theme Toggle (Synced with theme-init.js, accessible aria state & LUME)
   * ---------------------------------------------------------------------- */
  const themeToggle = document.getElementById('theme-toggle');

  function getCurrentTheme() {
    return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  }

  function syncThemeButton() {
    if (!themeToggle) return;
    const isLight = getCurrentTheme() === 'light';
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark theme' : 'Switch to light theme'
    );
  }

  syncThemeButton();

  let themeTransitionTimer = null;

  function applyTheme(next) {
    root.setAttribute('data-theme', next);
    safeStorageSet(THEME_KEY, next);
    syncThemeButton();
    state.lumeModule?.updateTheme?.(next);
  }

  themeToggle?.addEventListener('click', () => {
    const next = getCurrentTheme() === 'dark' ? 'light' : 'dark';
    if (reducedMotionQuery.matches) {
      applyTheme(next);
      return;
    }
    if (typeof document.startViewTransition === 'function') {
      try {
        const transition = document.startViewTransition(() => applyTheme(next));
        transition?.finished?.catch?.(() => {});
        return;
      } catch {
        applyTheme(next);
        return;
      }
    }
    if (themeTransitionTimer !== null) {
      window.clearTimeout(themeTransitionTimer);
      themeTransitionTimer = null;
    }
    root.classList.add('theme-transitioning');
    applyTheme(next);
    themeTransitionTimer = window.setTimeout(() => {
      root.classList.remove('theme-transitioning');
      themeTransitionTimer = null;
    }, 460);
  });

  /* ------------------------------------------------------------------------
   * Mobile Menu Drawer (Escape, outside click, and desktop resize reset)
   * ---------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const siteHeader = document.getElementById('site-header');

  function closeMobileDrawer(restoreFocus = false) {
    if (!mobileDrawer || mobileDrawer.hidden) return;
    mobileDrawer.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
    if (restoreFocus) menuToggle?.focus();
  }

  menuToggle?.addEventListener('click', () => {
    if (!mobileDrawer) return;
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeMobileDrawer(false));
  });

  document.addEventListener('click', (e) => {
    if (!mobileDrawer || mobileDrawer.hidden) return;
    if (siteHeader && !siteHeader.contains(e.target)) {
      closeMobileDrawer(false);
    }
  });

  /* ------------------------------------------------------------------------
   * Hero Pure CSS 3D Pointer Tilt (Zero WebGL, CSP-Safe)
   * ---------------------------------------------------------------------- */
  const portraitStage = document.querySelector('.portrait-stage');
  const portraitFrame = portraitStage?.querySelector('.portrait-frame') || null;
  const MAX_PORTRAIT_TILT_DEG = 5.5;

  function resetPortraitTilt() {
    if (!portraitFrame) return;
    portraitFrame.style.setProperty('--tilt-x', '0deg');
    portraitFrame.style.setProperty('--tilt-y', '0deg');
  }

  if (portraitStage && portraitFrame) {
    const isPortraitTiltDisabled = (event) =>
      reducedMotionQuery.matches ||
      coarsePointerQuery.matches ||
      (event?.pointerType && event.pointerType === 'touch');

    portraitStage.addEventListener('pointermove', (e) => {
      if (isPortraitTiltDisabled(e)) {
        resetPortraitTilt();
        return;
      }
      const rect = portraitStage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      const tiltX = -ny * MAX_PORTRAIT_TILT_DEG;
      const tiltY = nx * MAX_PORTRAIT_TILT_DEG;
      portraitFrame.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      portraitFrame.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
    });

    portraitStage.addEventListener('pointerleave', resetPortraitTilt);
    portraitStage.addEventListener('pointercancel', resetPortraitTilt);
    coarsePointerQuery.addEventListener?.('change', (e) => {
      if (e.matches) resetPortraitTilt();
    });
  }

  /* ------------------------------------------------------------------------
   * DOM References for Projects Toolbar, Carousel & Modal
   * ---------------------------------------------------------------------- */
  const projectsSection = document.getElementById('projects');
  const projectsPanel = document.getElementById('projects-panel');
  const projectsGrid = document.getElementById('projects-grid');
  const projectsEmpty = document.getElementById('projects-empty');
  const projectsStageNotice = document.getElementById('projects-stage-notice');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
  const viewMode3dBtn = document.getElementById('view-mode-3d');
  const viewModeGridBtn = document.getElementById('view-mode-grid');

  const carouselRegion = document.getElementById('carousel-region');
  const carouselHint = document.getElementById('carousel-hint');
  const carouselLumeStage = document.getElementById('carousel-lume-stage');
  const carouselControls = document.getElementById('carousel-controls');
  const carouselPrevBtn = document.getElementById('carousel-prev');
  const carouselNextBtn = document.getElementById('carousel-next');
  const carouselDotsEl = document.getElementById('carousel-dots');
  const carouselCounterEl = document.getElementById('carousel-counter');
  const carouselSingleCaption = document.getElementById('carousel-single-caption');
  const carouselStatusEl = document.getElementById('carousel-status');

  const modalBackdrop = document.getElementById('project-modal');
  const modalDialog = modalBackdrop?.querySelector('.modal-dialog');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalRepoLink = document.getElementById('modal-repo-link');
  const modalClose = document.getElementById('modal-close');
  const modalDismiss = document.getElementById('modal-dismiss-btn');
  const backgroundLandmarks = [
    document.getElementById('site-header'),
    document.getElementById('main-content'),
    document.getElementById('site-footer')
  ].filter(Boolean);

  let lastFocusedTrigger = null;

  /* ------------------------------------------------------------------------
   * Stage Notice (1-rAF live region announcement for screen readers)
   * ---------------------------------------------------------------------- */
  function showStageNotice(message) {
    if (!projectsStageNotice) return;
    if (state.noticeRaf !== null) {
      window.cancelAnimationFrame(state.noticeRaf);
      state.noticeRaf = null;
    }
    projectsStageNotice.textContent = '';
    projectsStageNotice.hidden = false;
    state.noticeRaf = window.requestAnimationFrame(() => {
      state.noticeRaf = null;
      projectsStageNotice.textContent = message;
    });
  }

  function hideStageNotice() {
    if (!projectsStageNotice) return;
    if (state.noticeRaf !== null) {
      window.cancelAnimationFrame(state.noticeRaf);
      state.noticeRaf = null;
    }
    projectsStageNotice.textContent = '';
    projectsStageNotice.hidden = true;
  }

  /* ------------------------------------------------------------------------
   * Shared Telemetry Row (2D Grid cards — mirrors 3D monolith telemetry)
   * ---------------------------------------------------------------------- */
  function populateTelemetryRow(rowEl, project) {
    const key = extractRepoKey(project.repoUrl);
    const entry = key ? state.telemetryMap[key] : null;
    const frag = document.createDocumentFragment();

    if (entry) {
      if (entry.language) {
        const langWrap = document.createElement('span');
        langWrap.className = 'telemetry-item telemetry-lang';
        const dot = document.createElement('span');
        dot.className = 'telemetry-dot';
        dot.setAttribute('aria-hidden', 'true');
        dot.style.backgroundColor = getLangColor(entry.language);
        const text = document.createElement('span');
        text.textContent = entry.language;
        langWrap.append(dot, text);
        frag.appendChild(langWrap);
      }

      const dateText = formatTelemetryDate(entry.pushedAt);
      if (dateText) {
        const dateEl = document.createElement('span');
        dateEl.className = 'telemetry-item telemetry-updated';
        dateEl.textContent = `Updated ${dateText}`;
        frag.appendChild(dateEl);
      }

      if (entry.stars > 0) {
        const starsEl = document.createElement('span');
        starsEl.className = 'telemetry-item telemetry-stars';
        starsEl.textContent = `\u2605 ${entry.stars}`;
        frag.appendChild(starsEl);
      }
    }

    rowEl.replaceChildren(frag);
  }

  function buildProjectCard(project) {
    const article = document.createElement('article');
    article.className = 'project-card';
    article.dataset.projectId = project.id;

    const top = document.createElement('div');
    top.className = 'project-card-top';

    const meta = document.createElement('span');
    meta.className = 'project-meta';
    meta.textContent = project.categoryLabel;
    top.appendChild(meta);

    if (project.featured) {
      const badge = document.createElement('span');
      badge.className = 'project-featured-tag';
      badge.textContent = 'Featured';
      top.appendChild(badge);
    }

    const title = document.createElement('h3');
    title.className = 'project-title';
    title.textContent = project.title;

    const desc = document.createElement('p');
    desc.className = 'project-desc';
    desc.textContent = project.summary;

    const telemetryRow = document.createElement('div');
    telemetryRow.className = 'project-telemetry';
    populateTelemetryRow(telemetryRow, project);

    const tagsWrap = document.createElement('div');
    tagsWrap.className = 'project-tags';
    project.tags.forEach((t) => {
      const tag = document.createElement('span');
      tag.className = 'project-tag';
      tag.textContent = t;
      tagsWrap.appendChild(tag);
    });

    const actions = document.createElement('div');
    actions.className = 'project-actions';

    const safeUrl = safeHttpsUrl(project.repoUrl, 'github.com');
    if (safeUrl) {
      const link = document.createElement('a');
      link.href = safeUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.className = 'project-link';

      const linkText = document.createElement('span');
      linkText.textContent = 'Source Code';
      link.appendChild(linkText);
      link.appendChild(createArrowIcon(14));
      actions.appendChild(link);
    }

    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.className = 'details-btn';
    detailsBtn.dataset.openModal = project.id;
    detailsBtn.textContent = 'Details \u2192';
    actions.appendChild(detailsBtn);

    article.append(top, title, desc, telemetryRow, tagsWrap, actions);
    return article;
  }

  function renderProjectsGrid(list) {
    if (!projectsGrid) return;
    const frag = document.createDocumentFragment();
    list.forEach((project) => frag.appendChild(buildProjectCard(project)));
    projectsGrid.replaceChildren(frag);
  }

  function patchGridTelemetry() {
    if (!projectsGrid) return;
    const cards = projectsGrid.querySelectorAll('.project-card[data-project-id]');
    cards.forEach((card) => {
      const id = card.dataset.projectId;
      const project = PROJECTS.find((p) => p.id === id);
      const row = card.querySelector('.project-telemetry');
      if (project && row) {
        populateTelemetryRow(row, project);
      }
    });
  }

  /* ------------------------------------------------------------------------
   * Derived Lifecycle Coordinator & Lazy LUME Scene Loader
   * ---------------------------------------------------------------------- */
  const shouldMountCarousel = () =>
    state.webglOk &&
    !state.contextLost &&
    !state.lumeLoadFailed &&
    !reducedMotionQuery.matches &&
    state.viewMode === '3d' &&
    state.filteredProjects.length > 0 &&
    Boolean(carouselLumeStage);

  const shouldRunCarousel = () =>
    state.carouselMounted &&
    state.carouselIntersecting &&
    state.viewMode === '3d' &&
    state.filteredProjects.length > 0 &&
    !document.hidden &&
    !state.modalOpen &&
    !reducedMotionQuery.matches &&
    state.webglOk;

  function syncSceneRunState() {
    if (!state.lumeModule) return;
    state.lumeModule.setCarouselPaused(!shouldRunCarousel());
  }

  function syncCarouselControls(payload) {
    const count =
      payload && typeof payload.count === 'number'
        ? payload.count
        : state.filteredProjects.length;
    const activeIndex =
      payload && typeof payload.activeIndex === 'number' && count > 0
        ? Math.min(Math.max(0, payload.activeIndex), count - 1)
        : 0;
    const project =
      (payload && payload.project) || (count > 0 ? state.filteredProjects[activeIndex] : null);

    state.activeIndex = activeIndex;

    if (carouselControls) {
      carouselControls.hidden = count === 0;
    }

    if (count === 0) {
      if (carouselHint) carouselHint.hidden = true;
      if (carouselDotsEl) carouselDotsEl.replaceChildren();
      if (carouselCounterEl) carouselCounterEl.textContent = '0 / 0';
      if (carouselSingleCaption) carouselSingleCaption.hidden = true;
      if (carouselStatusEl) carouselStatusEl.textContent = '';
      return;
    }

    const isSingle = count === 1;
    const isDual = count === 2;

    if (carouselHint) {
      carouselHint.hidden = isSingle || reducedMotionQuery.matches;
    }
    if (carouselPrevBtn) {
      carouselPrevBtn.disabled = isSingle || (isDual && activeIndex <= 0);
    }
    if (carouselNextBtn) {
      carouselNextBtn.disabled = isSingle || (isDual && activeIndex >= count - 1);
    }
    if (carouselSingleCaption) {
      carouselSingleCaption.hidden = !isSingle;
      if (isSingle) carouselSingleCaption.textContent = '1 of 1 project';
    }
    if (carouselCounterEl) {
      carouselCounterEl.hidden = isSingle;
      carouselCounterEl.textContent = `${activeIndex + 1} / ${count}`;
    }

    if (carouselDotsEl) {
      carouselDotsEl.hidden = isSingle;
      if (isSingle) {
        carouselDotsEl.replaceChildren();
      } else {
        const expectedIds = state.filteredProjects.map((p) => p.id).join('|');
        if (carouselDotsEl.dataset.projectIds !== expectedIds) {
          carouselDotsEl.dataset.projectIds = expectedIds;
          const frag = document.createDocumentFragment();
          state.filteredProjects.forEach((p, idx) => {
            const dot = document.createElement('button');
            dot.type = 'button';
            dot.className = 'carousel-dot';
            dot.dataset.slideIndex = String(idx);
            dot.setAttribute('aria-label', `Show project ${idx + 1} of ${count}: ${p.title}`);
            dot.addEventListener('click', () => goToSlide(idx));
            frag.appendChild(dot);
          });
          carouselDotsEl.replaceChildren(frag);
        }
        const dots = carouselDotsEl.querySelectorAll('.carousel-dot');
        dots.forEach((dot, idx) => {
          const isCurrent = idx === activeIndex;
          dot.classList.toggle('is-active', isCurrent);
          if (isCurrent) dot.setAttribute('aria-current', 'true');
          else dot.removeAttribute('aria-current');
        });
      }
    }

    if (carouselStatusEl && project) {
      carouselStatusEl.textContent = `Project ${activeIndex + 1} of ${count}: ${project.title}`;
    }
  }

  function syncProjectsViewUI() {
    const count = state.filteredProjects.length;
    const is3d =
      state.viewMode === '3d' &&
      state.webglOk &&
      !state.contextLost &&
      !state.lumeLoadFailed &&
      !reducedMotionQuery.matches;

    if (viewMode3dBtn) {
      viewMode3dBtn.classList.toggle('is-active', is3d);
      viewMode3dBtn.setAttribute('aria-pressed', String(is3d));
      viewMode3dBtn.disabled = !state.webglOk || state.contextLost || state.lumeLoadFailed;
      if (viewMode3dBtn.disabled) {
        viewMode3dBtn.setAttribute('aria-describedby', 'projects-stage-notice');
      } else {
        viewMode3dBtn.removeAttribute('aria-describedby');
      }
    }
    if (viewModeGridBtn) {
      viewModeGridBtn.classList.toggle('is-active', !is3d);
      viewModeGridBtn.setAttribute('aria-pressed', String(!is3d));
    }

    if (count === 0) {
      if (carouselRegion) carouselRegion.hidden = true;
      if (projectsGrid) projectsGrid.hidden = true;
      if (projectsEmpty) projectsEmpty.hidden = false;
      syncCarouselControls({ activeIndex: 0, count: 0, project: null });
      return;
    }

    if (projectsEmpty) projectsEmpty.hidden = true;
    if (carouselRegion) carouselRegion.hidden = !is3d;
    if (projectsGrid) projectsGrid.hidden = is3d;

    if (is3d) {
      syncCarouselControls({
        activeIndex: Math.min(state.activeIndex, count - 1),
        count,
        project: state.filteredProjects[Math.min(state.activeIndex, count - 1)] || null
      });
    } else if (carouselStatusEl) {
      carouselStatusEl.textContent = '';
    }
  }

  function handleWebGLUnavailable(message) {
    state.webglOk = false;
    state.contextLost = true;
    state.carouselMountGen += 1;
    state.viewMode = 'grid';

    if (state.lumeModule) {
      try {
        if (typeof state.lumeModule.destroy === 'function') {
          state.lumeModule.destroy();
        }
      } catch {
        // Ignore teardown errors during fallback
      }
    }
    state.carouselMounted = false;
    if (carouselStatusEl) carouselStatusEl.textContent = '';

    syncProjectsViewUI();
    showStageNotice(message);
  }

  function handleContextLost() {
    if (state.contextLost) return;
    handleWebGLUnavailable(NOTICE_CONTEXT_LOST);
  }

  function ensureLumeModule() {
    if (state.lumeModule) return Promise.resolve(state.lumeModule);
    if (state.lumeLoadFailed) return Promise.resolve(null);
    if (!state.lumeModulePromise) {
      state.lumeModulePromise = import(LUME_MODULE_PATH)
        .then((mod) => {
          state.lumeModule = mod;
          return mod;
        })
        .catch(() => {
          state.lumeLoadFailed = true;
          state.lumeModulePromise = null;
          handleWebGLUnavailable(NOTICE_WEBGL_UNAVAILABLE);
          return null;
        });
    }
    return state.lumeModulePromise;
  }

  function unmountCarousel() {
    if (!state.carouselMounted) return;
    state.carouselMounted = false;
    if (state.lumeModule && typeof state.lumeModule.destroyCarousel === 'function') {
      state.lumeModule.destroyCarousel();
    } else if (state.lumeModule && typeof state.lumeModule.setCarouselPaused === 'function') {
      state.lumeModule.setCarouselPaused(true);
    }
  }

  async function syncMountState() {
    const needCarousel = shouldMountCarousel();

    if (!needCarousel) {
      syncSceneRunState();
      return;
    }

    const carouselGen = ++state.carouselMountGen;
    const mod = await ensureLumeModule();
    if (!mod) return;

    // Re-evaluate live predicates after async dynamic import
    if (
      carouselGen === state.carouselMountGen &&
      shouldMountCarousel() &&
      !state.carouselMounted &&
      carouselLumeStage
    ) {
      const carouselRes = mod.initCarouselScene({
        container: carouselLumeStage,
        projects: state.filteredProjects,
        telemetryMap: state.telemetryMap,
        theme: getCurrentTheme(),
        onActiveChange: (info) => syncCarouselControls(info),
        onOpenModal: (projectId, triggerEl) => openProjectModal(projectId, triggerEl),
        onContextLost: () => handleContextLost('carousel')
      });
      if (carouselRes && carouselRes.ok) {
        state.carouselMounted = true;
        const result = mod.updateProjects(state.filteredProjects, state.telemetryMap);
        if (result) syncCarouselControls(result);
      } else {
        handleWebGLUnavailable(NOTICE_WEBGL_UNAVAILABLE);
        return;
      }
    }

    if (typeof mod.updateTheme === 'function') {
      mod.updateTheme(getCurrentTheme());
    }
    syncSceneRunState();
  }

  function stepSlide(delta) {
    if (!state.carouselMounted || !state.lumeModule) return;
    const result = state.lumeModule.stepCarousel(delta);
    if (result) syncCarouselControls(result);
  }

  function goToSlide(index) {
    if (!state.carouselMounted || !state.lumeModule) return;
    const result = state.lumeModule.goToProject(index);
    if (result) syncCarouselControls(result);
  }

  carouselPrevBtn?.addEventListener('click', () => stepSlide(-1));
  carouselNextBtn?.addEventListener('click', () => stepSlide(1));

  carouselRegion?.addEventListener('keydown', (e) => {
    if (state.viewMode !== '3d' || state.filteredProjects.length <= 1) return;
    const target = e.target;
    if (target && target.closest && target.closest('.filter-bar, input, textarea, select')) {
      return;
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepSlide(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepSlide(1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      goToSlide(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      goToSlide(state.filteredProjects.length - 1);
    }
  });

  function setViewMode(mode, persist = true) {
    if (mode !== '3d' && mode !== 'grid') return;
    if (mode === '3d' && (!state.webglOk || state.contextLost || state.lumeLoadFailed)) return;
    if (mode === '3d' && reducedMotionQuery.matches) return;

    if (persist) {
      state.savedViewPref = mode;
      safeStorageSet(VIEW_MODE_KEY, mode);
    }

    state.viewMode = reducedMotionQuery.matches ? 'grid' : mode;
    syncProjectsViewUI();

    if (state.viewMode === '3d') {
      if (state.carouselMounted && state.lumeModule) {
        const result = state.lumeModule.updateProjects(state.filteredProjects, state.telemetryMap);
        if (result) syncCarouselControls(result);
        syncSceneRunState();
      } else {
        state.projectsNearViewport = true;
        syncMountState();
      }
    } else {
      state.carouselMountGen += 1;
      if (!desktopMq.matches && state.carouselMounted) {
        unmountCarousel();
      }
      syncSceneRunState();
    }
  }

  viewMode3dBtn?.addEventListener('click', () => setViewMode('3d', true));
  viewModeGridBtn?.addEventListener('click', () => setViewMode('grid', true));

  /* ------------------------------------------------------------------------
   * Projects Filtering, WAI-ARIA Tabs & Accessible Modal Focus Trap
   * ---------------------------------------------------------------------- */
  function renderProjects(filter = 'all') {
    state.filter = filter;
    state.filteredProjects =
      filter === 'all' ? PROJECTS.slice() : PROJECTS.filter((p) => p.category === filter);
    state.activeIndex = 0;

    renderProjectsGrid(state.filteredProjects);
    syncProjectsViewUI();

    if (state.carouselMounted && state.lumeModule) {
      const result = state.lumeModule.updateProjects(state.filteredProjects, state.telemetryMap);
      if (result) syncCarouselControls(result);
      syncSceneRunState();
    } else if (shouldMountCarousel() && (state.lumeModule || state.projectsNearViewport)) {
      syncMountState();
    }
  }

  function activateFilterTab(btn, focusTab = false) {
    const nextFilter = btn.dataset.filter || 'all';
    const isAlreadyActive = nextFilter === state.filter && btn.getAttribute('aria-selected') === 'true';
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
      b.setAttribute('tabindex', active ? '0' : '-1');
    });
    const panelTarget = projectsPanel || projectsGrid;
    if (panelTarget && btn.id) {
      panelTarget.setAttribute('aria-labelledby', btn.id);
    }
    if (!isAlreadyActive) {
      renderProjects(nextFilter);
    }
    if (focusTab) btn.focus();
  }

  filterButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => activateFilterTab(btn, false));
    btn.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % filterButtons.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + filterButtons.length) % filterButtons.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = filterButtons.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        activateFilterTab(filterButtons[nextIdx], true);
      }
    });
  });

  function setBackgroundInert(isInert) {
    backgroundLandmarks.forEach((el) => {
      if ('inert' in el) el.inert = isInert;
      if (isInert) el.setAttribute('aria-hidden', 'true');
      else el.removeAttribute('aria-hidden');
    });
  }

  function getFocusableElements(container) {
    if (!container) return [];
    return Array.from(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && !el.closest('[hidden]') && el.offsetParent !== null);
  }

  function trapFocusInDialog(e, dialog) {
    if (!dialog) return;
    const focusables = getFocusableElements(dialog);
    if (!focusables.length) {
      e.preventDefault();
      dialog.focus();
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;
    if (!dialog.contains(active)) {
      e.preventDefault();
      (e.shiftKey ? last : first).focus();
      return;
    }
    if (e.shiftKey && (active === first || active === dialog)) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && active === last) {
      e.preventDefault();
      first.focus();
    }
  }

  function escapeCssIdent(value) {
    if (typeof CSS !== 'undefined' && typeof CSS.escape === 'function') {
      return CSS.escape(value);
    }
    return String(value).replace(/"/g, '\\"');
  }

  function isRestoreTargetFocusable(el) {
    return Boolean(el && el.isConnected && !el.closest('[inert]') && !el.closest('[hidden]'));
  }

  function shouldRestoreModalFocus(options) {
    return !(options && typeof options === 'object' && options.restoreFocus === false);
  }

  function isAnyModalOpen() {
    return Boolean(
      (modalBackdrop && !modalBackdrop.hidden) ||
      (emailModal && !emailModal.hidden) ||
      (expModal && !expModal.hidden)
    );
  }

  function syncModalOverlayState() {
    const anyOpen = isAnyModalOpen();
    state.modalOpen = anyOpen;
    document.body.style.overflow = anyOpen ? 'hidden' : '';
    setBackgroundInert(anyOpen);
    syncSceneRunState();
  }

  function closeAllModals(options = { restoreFocus: false }) {
    const opts = { restoreFocus: shouldRestoreModalFocus(options) };
    closeMobileDrawer(false);
    if (modalBackdrop && !modalBackdrop.hidden) closeProjectModal(opts);
    if (emailModal && !emailModal.hidden) closeEmailModal(opts);
    if (expModal && !expModal.hidden) closeExperienceModal(opts);
  }

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modalBackdrop) return;

    closeAllModals({ restoreFocus: false });

    lastFocusedTrigger =
      triggerEl || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    state.activeModalProjectId = projectId;

    if (modalCategory) modalCategory.textContent = project.categoryLabel;
    if (modalTitle) modalTitle.textContent = project.title;
    if (modalDesc) modalDesc.textContent = project.summary;

    if (modalHighlights) {
      const hFrag = document.createDocumentFragment();
      project.highlights.forEach((h) => {
        const li = document.createElement('li');
        li.textContent = h;
        hFrag.appendChild(li);
      });
      modalHighlights.replaceChildren(hFrag);
    }

    if (modalTags) {
      const tFrag = document.createDocumentFragment();
      project.tags.forEach((t) => {
        const span = document.createElement('span');
        span.className = 'project-tag';
        span.textContent = t;
        tFrag.appendChild(span);
      });
      modalTags.replaceChildren(tFrag);
    }

    if (modalRepoLink) {
      const safeUrl = safeHttpsUrl(project.repoUrl, 'github.com');
      modalRepoLink.href = safeUrl || '#';
      modalRepoLink.hidden = !safeUrl;
    }

    if (modalDialog) modalDialog.scrollTop = 0;
    modalBackdrop.hidden = false;
    syncModalOverlayState();
    (modalClose || modalDialog)?.focus();
  }

  function closeProjectModal(options) {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    const restoreFocus = shouldRestoreModalFocus(options);
    modalBackdrop.hidden = true;

    const projectId = state.activeModalProjectId;
    state.activeModalProjectId = null;
    const triggerToRestore = lastFocusedTrigger;
    lastFocusedTrigger = null;

    syncModalOverlayState();
    if (!restoreFocus || isAnyModalOpen()) return;

    if (isRestoreTargetFocusable(triggerToRestore)) {
      triggerToRestore.focus();
      return;
    }

    if (projectId) {
      const escapedId = escapeCssIdent(projectId);
      const scope =
        state.viewMode === '3d' && carouselRegion && !carouselRegion.hidden
          ? carouselRegion
          : projectsGrid;
      const fallbackTrigger = scope?.querySelector(`[data-open-modal="${escapedId}"]`);
      if (isRestoreTargetFocusable(fallbackTrigger)) {
        fallbackTrigger.focus();
        return;
      }
    }

    const activeTab = filterButtons.find((b) => b.getAttribute('aria-selected') === 'true');
    activeTab?.focus();
  }

  projectsGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-modal]');
    if (btn) {
      openProjectModal(btn.dataset.openModal, btn);
    }
  });

  modalClose?.addEventListener('click', () => closeProjectModal());
  modalDismiss?.addEventListener('click', () => closeProjectModal());
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });

  /* ------------------------------------------------------------------------
   * Breakpoint, Motion & Visibility Listeners
   * ---------------------------------------------------------------------- */
  desktopMq.addEventListener?.('change', (e) => {
    if (e.matches) closeMobileDrawer(false);
    if (!e.matches && state.viewMode === 'grid' && state.carouselMounted) {
      state.carouselMountGen += 1;
      unmountCarousel();
    }
    if (state.savedViewPref === null && state.webglOk && !state.contextLost && !reducedMotionQuery.matches) {
      state.viewMode = e.matches ? '3d' : 'grid';
      syncProjectsViewUI();
      if (state.viewMode === '3d') {
        if (state.lumeModule || state.projectsNearViewport) {
          syncMountState();
        }
      } else {
        state.carouselMountGen += 1;
        unmountCarousel();
        syncSceneRunState();
      }
    }
  });

  reducedMotionQuery.addEventListener?.('change', (e) => {
    if (e.matches) {
      root.setAttribute('data-reduced-motion', 'true');
      resetPortraitTilt();
      state.carouselMountGen += 1;
      state.viewMode = 'grid';
      unmountCarousel();
      syncProjectsViewUI();
    } else {
      root.removeAttribute('data-reduced-motion');
      if (state.webglOk && !state.contextLost && !state.lumeLoadFailed) {
        state.viewMode = state.savedViewPref ?? (desktopMq.matches ? '3d' : 'grid');
      }
      syncProjectsViewUI();
      if (state.lumeModule || state.projectsNearViewport) {
        syncMountState();
      }
    }
  });

  document.addEventListener('visibilitychange', () => {
    syncSceneRunState();
  });

  if ('IntersectionObserver' in window) {
    const stageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === projectsPanel) {
            state.carouselIntersecting = entry.isIntersecting;
          }
        });
        syncSceneRunState();
      },
      { threshold: 0.05 }
    );
    if (projectsPanel) stageObserver.observe(projectsPanel);

    const lazyTarget = projectsSection || projectsPanel;
    if (lazyTarget) {
      const projectsLazyObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              state.projectsNearViewport = true;
              projectsLazyObserver.disconnect();
              if (shouldMountCarousel()) {
                syncMountState();
              }
              break;
            }
          }
        },
        { rootMargin: '300px 0px' }
      );
      projectsLazyObserver.observe(lazyTarget);
    }
  }

  /* ------------------------------------------------------------------------
   * Initial Projects & WebGL Unavailable Notice Setup
   * ---------------------------------------------------------------------- */
  renderProjects('all');
  if (!state.webglOk) {
    showStageNotice(NOTICE_WEBGL_UNAVAILABLE);
  } else {
    hideStageNotice();
  }

  /* ------------------------------------------------------------------------
   * Live GitHub Telemetry (XSS-Safe DOM, v3 Schema Validation, 15-min TTL)
   * ---------------------------------------------------------------------- */
  function applyTelemetryMap(nextMap) {
    state.telemetryMap = nextMap;
    patchGridTelemetry();
    if (state.carouselMounted && state.lumeModule) {
      const result = state.lumeModule.updateProjects(state.filteredProjects, state.telemetryMap);
      if (result) syncCarouselControls(result);
    }
  }

  function readBackoffUntil() {
    const raw = safeStorageGet(GH_BACKOFF_KEY);
    if (!raw) return 0;
    const ts = Number(raw);
    if (!Number.isFinite(ts) || ts <= 0) {
      safeStorageRemove(GH_BACKOFF_KEY);
      return 0;
    }
    return ts;
  }

  function readCachedGitHub() {
    safeStorageRemove(GH_LEGACY_CACHE_KEY);
    const raw = safeStorageGet(GH_CACHE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      const valid = validateTelemetryCache(parsed);
      if (!valid) {
        safeStorageRemove(GH_CACHE_KEY);
        return null;
      }
      return valid;
    } catch {
      safeStorageRemove(GH_CACHE_KEY);
      return null;
    }
  }

  const cachedGh = readCachedGitHub();
  if (cachedGh) {
    state.telemetryMap =
      Object.keys(cachedGh.telemetry).length > 0 ? cachedGh.telemetry : FALLBACK_TELEMETRY;
    patchGridTelemetry();
  }

  async function syncGitHubLive() {
    const now = Date.now();
    if (now < readBackoffUntil()) return;
    if (cachedGh && now < cachedGh.expiresAt) return;

    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller
      ? window.setTimeout(() => controller.abort(), GH_FETCH_TIMEOUT_MS)
      : null;

    try {
      const fetchOpts = {
        headers: { Accept: 'application/vnd.github+json' },
        signal: controller?.signal
      };
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, fetchOpts),
        fetch(
          `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=100`,
          fetchOpts
        )
      ]);

      // Respect GitHub 403/429 rate limits in a dedicated backoff key without poisoning cache
      const isUserLimited = userRes.status === 403 || userRes.status === 429;
      const isReposLimited = reposRes.status === 403 || reposRes.status === 429;
      if (isUserLimited || isReposLimited) {
        const limitedRes = isReposLimited ? reposRes : userRes;
        const retryAfter = limitedRes.headers.get('Retry-After') || '';
        const resetHeader = limitedRes.headers.get('X-RateLimit-Reset') || '';
        const backoffMs = clampBackoffMs(resetHeader, now, retryAfter);
        safeStorageSet(GH_BACKOFF_KEY, String(now + backoffMs));
        return;
      }

      if (!userRes.ok || !reposRes.ok) return;

      const user = await userRes.json();
      const repos = await reposRes.json();
      if (!user || typeof user !== 'object' || Array.isArray(user) || !Array.isArray(repos)) return;

      const portfolioRepo = `${GITHUB_USERNAME}.github.io`;
      const relevantRepos = repos.filter(
        (r) =>
          r &&
          typeof r.name === 'string' &&
          r.name !== GITHUB_USERNAME &&
          r.name !== portfolioRepo &&
          (!r.fork || r.name === 'Monitoring-System')
      );

      const languages = Object.create(null);
      relevantRepos.forEach((r) => {
        if (typeof r.language === 'string' && r.language.trim()) {
          const lang = r.language.trim();
          languages[lang] = (languages[lang] || 0) + 1;
        }
      });

      const topRecent = relevantRepos
        .slice(0, 3)
        .map((r) => {
          const htmlUrl = isOwnedGitHubUrl(r.html_url);
          if (!htmlUrl) return null;
          const dateCandidate = r.pushed_at || r.updated_at || null;
          return {
            name: r.name,
            description: typeof r.description === 'string' ? r.description : '',
            language: typeof r.language === 'string' && r.language.trim() ? r.language.trim() : null,
            html_url: htmlUrl,
            pushed_at: isValidIsoDate(dateCandidate) ? dateCandidate : null
          };
        })
        .filter(Boolean);

      const telemetryMap = buildTelemetryMapFromRepos(relevantRepos);

      const freshData = {
        public_repos: toNonNegInt(user.public_repos) ?? 0,
        followers: toNonNegInt(user.followers) ?? 0,
        following: toNonNegInt(user.following) ?? 0,
        repos: topRecent,
        languages
      };

      safeStorageRemove(GH_BACKOFF_KEY);
      safeStorageSet(
        GH_CACHE_KEY,
        JSON.stringify({
          expiresAt: now + GH_CACHE_TTL_MS,
          data: freshData,
          telemetry: telemetryMap
        })
      );

      applyTelemetryMap(Object.keys(telemetryMap).length ? telemetryMap : FALLBACK_TELEMETRY);
    } catch {
      // Fallback or cached telemetry already applied cleanly
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
    }
  }

  syncGitHubLive();

  /* ------------------------------------------------------------------------
   * Copy Email & Email Compose Modal (works reliably without desktop mailto)
   * ---------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  let copyTimer = null;

  function showTimedFeedback(el, msg, timerRefSetter, getTimerRef) {
    if (!el) return;
    el.textContent = msg;
    const prev = getTimerRef();
    if (prev !== null) clearTimeout(prev);
    timerRefSetter(
      window.setTimeout(() => {
        el.textContent = '';
        timerRefSetter(null);
      }, 2400)
    );
  }

  function showCopyFeedback(msg) {
    showTimedFeedback(copyFeedback, msg, (v) => { copyTimer = v; }, () => copyTimer);
  }

  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.className = 'sr-only';
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand('copy');
    } catch {
      ok = false;
    }
    document.body.removeChild(ta);
    return ok;
  }

  async function copyEmailToClipboard(onResult) {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        onResult('Email copied!');
        return;
      }
    } catch {
      // Fall through to legacy textarea copy
    }
    onResult(legacyCopy(CONTACT_EMAIL) ? 'Email copied!' : `Copy: ${CONTACT_EMAIL}`);
  }

  copyBtn?.addEventListener('click', () => {
    copyEmailToClipboard(showCopyFeedback);
  });

  const emailModal = document.getElementById('email-modal');
  const emailModalDialog = emailModal?.querySelector('.modal-dialog');
  const emailModalCloseBtn = document.getElementById('email-modal-close');
  const emailModalCopyBtn = document.getElementById('email-modal-copy-btn');
  const emailModalFeedback = document.getElementById('email-modal-feedback');
  let emailModalTimer = null;
  let lastEmailTrigger = null;

  function showEmailModalFeedback(msg) {
    showTimedFeedback(emailModalFeedback, msg, (v) => { emailModalTimer = v; }, () => emailModalTimer);
  }

  function openEmailModal(triggerEl) {
    if (!emailModal) return;
    closeAllModals({ restoreFocus: false });

    lastEmailTrigger =
      triggerEl || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    if (emailModalFeedback) emailModalFeedback.textContent = '';
    if (emailModalDialog) emailModalDialog.scrollTop = 0;
    emailModal.hidden = false;
    syncModalOverlayState();
    (emailModalCloseBtn || emailModalDialog)?.focus();
  }

  function closeEmailModal(options) {
    if (!emailModal || emailModal.hidden) return;
    const restoreFocus = shouldRestoreModalFocus(options);
    emailModal.hidden = true;

    const triggerToRestore = lastEmailTrigger;
    lastEmailTrigger = null;

    syncModalOverlayState();
    if (!restoreFocus || isAnyModalOpen()) return;

    if (isRestoreTargetFocusable(triggerToRestore)) {
      triggerToRestore.focus();
    }
  }

  document.querySelectorAll('[data-email-trigger="true"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      openEmailModal(link);
    });
  });

  emailModalCopyBtn?.addEventListener('click', () => {
    copyEmailToClipboard(showEmailModalFeedback);
  });

  emailModalCloseBtn?.addEventListener('click', () => closeEmailModal());
  emailModal?.addEventListener('click', (e) => {
    if (e.target === emailModal) closeEmailModal();
  });

  /* ------------------------------------------------------------------------
   * Experience Detail Modal (mirrors Project Detail Modal accessibility)
   * ---------------------------------------------------------------------- */
  const EXPERIENCES = {
    'jackson-hewitt': {
      company: 'Jackson Hewitt',
      role: 'Associate Software Developer I',
      period: 'Sep 2025 – Present · Remote/Pune',
      metrics: [
        { value: '98%', label: 'API latency drop' },
        { value: '75k+', label: 'PDFs processed' },
        { value: '30+', label: 'Web APIs shipped' }
      ],
      highlights: [
        'Shipped 30+ Web APIs across in-house microservices and monolithic .NET applications.',
        'Achieved a 98% reduction in API latency (from 6s down to ~100ms) through database indexing and Apache JMeter performance tuning.',
        'Engineered a multi-threaded application processing 75k+ PDF records concurrently, eliminating manual data overhead.',
        'Developed and deployed internal AI agents to automate organizational workflows and decommissioned a legacy vendor for 5% organizational savings.',
        'Built RESTful APIs for a high-concurrency text scheduling system, authored automation tests, and facilitated Agile ceremonies across distributed teams.'
      ],
      tags: ['.NET', 'C++17', 'AWS', 'Distributed Systems']
    },
    incedo: {
      company: 'Incedo Inc.',
      role: 'Software Engineer',
      period: 'Jan 2024 – Sep 2024 · Pune, MH',
      metrics: [
        { value: '1,000+', label: 'Concurrent clients' },
        { value: '30%', label: 'Faster response' },
        { value: '2×', label: 'MySQL speed' }
      ],
      highlights: [
        'Spearheaded end-to-end development of a scalable Network Monitoring tool handling 1,000+ concurrent clients.',
        'Improved response time by 30% through low-level C++ / Linux network optimization.',
        'Optimized Linux system resource handling by 20% and fine-tuned MySQL queries for 2× faster data retrieval.',
        'Authored architecture blueprints and technical design specifications guiding team delivery.'
      ],
      tags: ['.NET', 'C++', 'SQL Server', 'APIs']
    }
  };

  const expModal = document.getElementById('experience-modal');
  const expModalDialog = expModal?.querySelector('.modal-dialog');
  const expModalPeriod = document.getElementById('exp-modal-period');
  const expModalTitle = document.getElementById('exp-modal-title');
  const expModalRole = document.getElementById('exp-modal-role');
  const expModalMetrics = document.getElementById('exp-modal-metrics');
  const expModalHighlights = document.getElementById('exp-modal-highlights');
  const expModalTags = document.getElementById('exp-modal-tags');
  const expModalCloseBtn = document.getElementById('exp-modal-close');
  const expModalDismissBtn = document.getElementById('exp-modal-dismiss-btn');
  let lastExpTrigger = null;

  function openExperienceModal(expId, triggerEl) {
    const exp = Object.prototype.hasOwnProperty.call(EXPERIENCES, expId) ? EXPERIENCES[expId] : null;
    if (!exp || !expModal) return;

    closeAllModals({ restoreFocus: false });

    lastExpTrigger =
      triggerEl || (document.activeElement instanceof HTMLElement ? document.activeElement : null);
    state.activeModalExpId = expId;

    if (expModalPeriod) expModalPeriod.textContent = exp.period;
    if (expModalTitle) expModalTitle.textContent = exp.company;
    if (expModalRole) expModalRole.textContent = exp.role;

    if (expModalMetrics) {
      const mFrag = document.createDocumentFragment();
      exp.metrics.forEach((m) => {
        const chip = document.createElement('div');
        chip.className = 'exp-modal-metric-chip';
        const val = document.createElement('strong');
        val.textContent = m.value;
        const lbl = document.createElement('span');
        lbl.textContent = m.label;
        chip.append(val, lbl);
        mFrag.appendChild(chip);
      });
      expModalMetrics.replaceChildren(mFrag);
    }

    if (expModalHighlights) {
      const hFrag = document.createDocumentFragment();
      exp.highlights.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        hFrag.appendChild(li);
      });
      expModalHighlights.replaceChildren(hFrag);
    }

    if (expModalTags) {
      const tFrag = document.createDocumentFragment();
      exp.tags.forEach((tag) => {
        const span = document.createElement('span');
        span.className = 'project-tag';
        span.textContent = tag;
        tFrag.appendChild(span);
      });
      expModalTags.replaceChildren(tFrag);
    }

    if (expModalDialog) expModalDialog.scrollTop = 0;
    expModal.hidden = false;
    syncModalOverlayState();
    (expModalCloseBtn || expModalDialog)?.focus();
  }

  function closeExperienceModal(options) {
    if (!expModal || expModal.hidden) return;
    const restoreFocus = shouldRestoreModalFocus(options);
    expModal.hidden = true;

    const expId = state.activeModalExpId;
    state.activeModalExpId = null;
    const triggerToRestore = lastExpTrigger;
    lastExpTrigger = null;

    syncModalOverlayState();
    if (!restoreFocus || isAnyModalOpen()) return;

    if (isRestoreTargetFocusable(triggerToRestore)) {
      triggerToRestore.focus();
      return;
    }

    if (expId) {
      const escapedId = escapeCssIdent(expId);
      const fallbackTrigger = document.querySelector(`[data-open-exp="${escapedId}"]`);
      if (isRestoreTargetFocusable(fallbackTrigger)) {
        fallbackTrigger.focus();
      }
    }
  }

  document.querySelectorAll('[data-open-exp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      openExperienceModal(btn.dataset.openExp, btn);
    });
  });

  expModalCloseBtn?.addEventListener('click', () => closeExperienceModal());
  expModalDismissBtn?.addEventListener('click', () => closeExperienceModal());
  expModal?.addEventListener('click', (e) => {
    if (e.target === expModal) closeExperienceModal();
  });

  function getActiveModal() {
    if (expModal && !expModal.hidden) {
      return { dialog: expModalDialog, close: closeExperienceModal };
    }
    if (emailModal && !emailModal.hidden) {
      return { dialog: emailModalDialog, close: closeEmailModal };
    }
    if (modalBackdrop && !modalBackdrop.hidden) {
      return { dialog: modalDialog, close: closeProjectModal };
    }
    return null;
  }

  document.addEventListener('keydown', (e) => {
    const activeModal = getActiveModal();
    if (e.key === 'Escape') {
      if (activeModal) {
        e.preventDefault();
        activeModal.close();
      } else if (mobileDrawer && !mobileDrawer.hidden) {
        e.preventDefault();
        closeMobileDrawer(true);
      }
      return;
    }

    if (e.key === 'Tab' && activeModal) {
      trapFocusInDialog(e, activeModal.dialog);
    }
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------------------------------
   * Scroll Reveal & Active Nav Tracking (with bottom-of-page #contact fix)
   * ---------------------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');
  if (!reducedMotionQuery.matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  const navLinks = Array.from(document.querySelectorAll('.nav-link'));
  const sections = Array.from(document.querySelectorAll('main section[id]'));

  function setActiveNav(sectionId) {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${sectionId}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.getAttribute('id'));
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));

    let scrollRaf = null;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollRaf !== null) return;
        scrollRaf = window.requestAnimationFrame(() => {
          scrollRaf = null;
          const nearBottom =
            window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;
          if (nearBottom) {
            const lastSec = sections[sections.length - 1];
            if (lastSec) setActiveNav(lastSec.getAttribute('id'));
          }
        });
      },
      { passive: true }
    );
  }
})();
