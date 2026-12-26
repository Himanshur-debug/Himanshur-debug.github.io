(() => {
  'use strict';

  const GITHUB_USERNAME = 'Himanshur-debug';
  const CONTACT_EMAIL = 'himanshu.rattan01@gmail.com';
  const GH_CACHE_KEY = 'himanshu-gh-telemetry-v2';
  const GH_CACHE_TTL_MS = 15 * 60 * 1000;
  const GH_FETCH_TIMEOUT_MS = 7000;
  const SVG_NS = 'http://www.w3.org/2000/svg';

  /* ------------------------------------------------------------------------
   * Safe Storage & URL Helpers (defends against strict privacy modes & XSS)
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

  function safeHttpsUrl(rawUrl, requiredHost) {
    try {
      const parsed = new URL(String(rawUrl));
      if (parsed.protocol !== 'https:') return null;
      if (requiredHost && parsed.hostname !== requiredHost) return null;
      return parsed.href;
    } catch {
      return null;
    }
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

  /* Fallback GitHub snapshot (renders instantly and if API rate-limits) */
  const FALLBACK_GITHUB = {
    public_repos: 15,
    followers: 5,
    following: 16,
    repos: [
      {
        name: 'Travel_planner_init',
        description: 'TravelGO 2.0 — Cross-platform Flutter (Android & iOS) travel planner with Riverpod, Material 3 & OWASP MASVS security',
        language: 'Dart',
        html_url: 'https://github.com/Himanshur-debug/Travel_planner_init',
        pushed_at: '2026-12-22T21:45:47Z'
      },
      {
        name: 'Monitoring-System',
        description: 'Async TLS WebSocket (wss://) C++ / Qt5-Qt6 system monitoring suite with Boost.Beast, OpenSSL, QtCharts & MySQL',
        language: 'C++',
        html_url: 'https://github.com/Himanshur-debug/Monitoring-System',
        pushed_at: '2026-12-22T07:31:38Z'
      },
      {
        name: 'ChatCLI-SP-',
        description: 'Hardened C++17 event-driven poll() LAN chat with HMAC-SHA256 room auth, DoS defenses & zero-dependency Terminal UI',
        language: 'C++',
        html_url: 'https://github.com/Himanshur-debug/ChatCLI-SP-',
        pushed_at: '2026-12-22T06:36:42Z'
      }
    ],
    languages: {
      'C++': 4,
      JavaScript: 2,
      Dart: 1,
      HTML: 1,
      Shell: 1
    }
  };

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

  /* ------------------------------------------------------------------------
   * Theme Toggle (Synced with theme-init.js & accessible aria state)
   * ---------------------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  function syncThemeButton() {
    if (!themeToggle) return;
    const isLight = root.getAttribute('data-theme') === 'light';
    themeToggle.setAttribute('aria-pressed', String(isLight));
    themeToggle.setAttribute(
      'aria-label',
      isLight ? 'Switch to dark theme' : 'Switch to light theme'
    );
  }

  syncThemeButton();

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    safeStorageSet('himanshu-theme', next);
    syncThemeButton();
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

  const desktopMq = window.matchMedia('(min-width: 721px)');
  desktopMq.addEventListener?.('change', (e) => {
    if (e.matches) closeMobileDrawer(false);
  });

  /* ------------------------------------------------------------------------
   * Role Typer Animation (Zero-CLS ghost sizer, live reduced-motion & tab pause)
   * ---------------------------------------------------------------------- */
  const typedEl = document.getElementById('typed-role');
  const sizerEl = document.getElementById('role-sizer');
  const roles = [
    '.NET Core & Microservices Developer',
    'C++17 Systems, Qt & TLS Networking',
    'Full-Stack · Spring, React & Flutter',
    'AWS Certified Cloud Practitioner'
  ];

  if (sizerEl?.parentElement) {
    const track = sizerEl.parentElement;
    sizerEl.textContent = `${roles[0]}\u00A0`;
    roles.slice(1).forEach((role) => {
      const ghost = document.createElement('span');
      ghost.className = 'role-sizer';
      ghost.textContent = `${role}\u00A0`;
      track.insertBefore(ghost, sizerEl.nextSibling);
    });
  }

  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let typerTimer = null;
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function stopTyper(resetToFirst = false) {
    if (typerTimer !== null) {
      clearTimeout(typerTimer);
      typerTimer = null;
    }
    if (resetToFirst && typedEl) {
      roleIdx = 0;
      charIdx = roles[0].length;
      deleting = true;
      typedEl.textContent = roles[0];
    }
  }

  function scheduleTyper(delay) {
    if (reducedMotionQuery.matches || document.hidden || !typedEl) return;
    typerTimer = window.setTimeout(() => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          scheduleTyper(2200);
          return;
        }
        scheduleTyper(50);
      } else {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          scheduleTyper(320);
          return;
        }
        scheduleTyper(26);
      }
    }, delay);
  }

  if (typedEl && !reducedMotionQuery.matches) {
    scheduleTyper(2400);
  }

  reducedMotionQuery.addEventListener?.('change', (e) => {
    if (e.matches) {
      stopTyper(true);
    } else {
      scheduleTyper(1200);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      stopTyper(false);
    } else if (!reducedMotionQuery.matches) {
      scheduleTyper(600);
    }
  });

  /* ------------------------------------------------------------------------
   * Projects Rendering (Safe DOM Construction), WAI-ARIA Tabs & Modal Focus Trap
   * ---------------------------------------------------------------------- */
  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = Array.from(document.querySelectorAll('.filter-btn'));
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

    article.append(top, title, desc, tagsWrap, actions);
    return article;
  }

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const list =
      filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    const frag = document.createDocumentFragment();
    if (!list.length) {
      const empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'No projects match this category yet.';
      frag.appendChild(empty);
    } else {
      list.forEach((project) => frag.appendChild(buildProjectCard(project)));
    }
    projectsGrid.replaceChildren(frag);
  }

  function activateFilterTab(btn, focusTab = false) {
    filterButtons.forEach((b) => {
      const active = b === btn;
      b.classList.toggle('is-active', active);
      b.setAttribute('aria-selected', String(active));
      b.setAttribute('tabindex', active ? '0' : '-1');
    });
    if (projectsGrid && btn.id) {
      projectsGrid.setAttribute('aria-labelledby', btn.id);
    }
    renderProjects(btn.dataset.filter);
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

  function getFocusableInModal() {
    if (!modalDialog) return [];
    return Array.from(
      modalDialog.querySelectorAll(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter((el) => !el.hidden && el.offsetParent !== null);
  }

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modalBackdrop) return;

    lastFocusedTrigger = triggerEl || null;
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

    setBackgroundInert(true);
    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    setBackgroundInert(false);
    lastFocusedTrigger?.focus();
  }

  projectsGrid?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open-modal]');
    if (btn) {
      openProjectModal(btn.dataset.openModal, btn);
    }
  });

  modalClose?.addEventListener('click', closeProjectModal);
  modalDismiss?.addEventListener('click', closeProjectModal);
  modalBackdrop?.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeProjectModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (modalBackdrop && !modalBackdrop.hidden) {
        closeProjectModal();
      } else if (mobileDrawer && !mobileDrawer.hidden) {
        closeMobileDrawer(true);
      }
      return;
    }

    if (e.key === 'Tab' && modalBackdrop && !modalBackdrop.hidden) {
      const focusables = getFocusableInModal();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  renderProjects('all');

  /* ------------------------------------------------------------------------
   * Live GitHub Telemetry (XSS-Safe DOM, 15-min TTL Cache, Timeout & Rate-Limit)
   * ---------------------------------------------------------------------- */
  function renderGitHubSection(data, statusLabel) {
    const reposEl = document.getElementById('gh-public-repos');
    const followersEl = document.getElementById('gh-followers');
    const followingEl = document.getElementById('gh-following');
    const topLangsEl = document.getElementById('gh-top-langs');
    const statusEl = document.getElementById('gh-sync-status');
    const langBarEl = document.getElementById('gh-lang-bar');
    const langLegendEl = document.getElementById('gh-lang-legend');
    const recentReposEl = document.getElementById('gh-recent-repos');

    if (reposEl) reposEl.textContent = String(data.public_repos);
    if (followersEl) followersEl.textContent = String(data.followers);
    if (followingEl) followingEl.textContent = String(data.following);
    if (statusEl) statusEl.textContent = statusLabel;

    const entries = Object.entries(data.languages || {})
      .filter(([lang, count]) => lang && lang.toLowerCase() !== 'hack' && count > 0)
      .sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, count]) => sum + count, 0) || 1;

    if (topLangsEl && entries.length) {
      topLangsEl.textContent = entries
        .slice(0, 4)
        .map(([l]) => l)
        .join(', ');
    }

    if (langBarEl && langLegendEl) {
      const barFrag = document.createDocumentFragment();
      const legFrag = document.createDocumentFragment();
      const ariaParts = [];

      entries.forEach(([lang, count]) => {
        const pctNum = (count / total) * 100;
        const pctText = pctNum.toFixed(1);
        const pctRound = Math.round(pctNum);
        const color = LANG_COLORS[lang] || LANG_COLORS.Other;
        ariaParts.push(`${lang} ${pctRound}%`);

        const seg = document.createElement('div');
        seg.className = 'gh-lang-segment';
        seg.style.width = `${pctText}%`;
        seg.style.backgroundColor = color;
        seg.title = `${lang}: ${pctText}%`;
        barFrag.appendChild(seg);

        const item = document.createElement('span');
        item.className = 'gh-legend-item';

        const swatch = document.createElement('span');
        swatch.className = 'gh-legend-swatch';
        swatch.style.backgroundColor = color;

        const label = document.createElement('span');
        label.textContent = `${lang} (${pctRound}%)`;

        item.append(swatch, label);
        legFrag.appendChild(item);
      });

      langBarEl.replaceChildren(barFrag);
      langBarEl.setAttribute(
        'aria-label',
        ariaParts.length
          ? `Repository language distribution: ${ariaParts.join(', ')}`
          : 'Repository language distribution'
      );
      langLegendEl.replaceChildren(legFrag);
    }

    if (recentReposEl) {
      const repoFrag = document.createDocumentFragment();
      (data.repos || []).slice(0, 3).forEach((repo) => {
        const safeUrl = safeHttpsUrl(repo.html_url, 'github.com');
        if (!safeUrl) return;

        const tile = document.createElement('a');
        tile.href = safeUrl;
        tile.target = '_blank';
        tile.rel = 'noopener noreferrer';
        tile.className = 'gh-repo-tile';

        const nameEl = document.createElement('span');
        nameEl.className = 'gh-repo-name';
        nameEl.textContent = `${repo.name || 'Repository'} \u2197`;

        const descEl = document.createElement('p');
        descEl.className = 'gh-repo-desc';
        descEl.textContent =
          repo.description && String(repo.description).trim()
            ? String(repo.description).trim()
            : 'Public software engineering repository on GitHub.';

        const foot = document.createElement('div');
        foot.className = 'gh-repo-foot';

        const langSpan = document.createElement('span');
        langSpan.textContent = repo.language || 'Code';

        const dateRaw = repo.pushed_at || repo.updated_at;
        const parsedDate = dateRaw ? new Date(dateRaw) : null;
        const updatedLabel =
          parsedDate && !Number.isNaN(parsedDate.getTime())
            ? `Updated ${parsedDate.toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric'
              })}`
            : '';

        const dateSpan = document.createElement('span');
        dateSpan.textContent = updatedLabel;

        foot.append(langSpan, dateSpan);
        tile.append(nameEl, descEl, foot);
        repoFrag.appendChild(tile);
      });
      recentReposEl.replaceChildren(repoFrag);
    }
  }

  function readCachedGitHub() {
    const raw = safeStorageGet(GH_CACHE_KEY);
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.expiresAt === 'number' && parsed.data) {
        return parsed;
      }
    } catch {
      return null;
    }
    return null;
  }

  const cachedGh = readCachedGitHub();
  if (cachedGh) {
    renderGitHubSection(cachedGh.data, 'Synced from GitHub (cached)');
  } else {
    renderGitHubSection(FALLBACK_GITHUB, 'Cached GitHub snapshot');
  }

  async function syncGitHubLive() {
    const now = Date.now();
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

      // Respect GitHub rate limits by caching backoff until reset timestamp
      if (userRes.status === 403 || reposRes.status === 403) {
        const resetSec = Number(
          reposRes.headers.get('X-RateLimit-Reset') ||
            userRes.headers.get('X-RateLimit-Reset') ||
            0
        );
        const backoffUntil =
          resetSec > 0 ? resetSec * 1000 : now + GH_CACHE_TTL_MS;
        safeStorageSet(
          GH_CACHE_KEY,
          JSON.stringify({
            expiresAt: backoffUntil,
            data: cachedGh?.data || FALLBACK_GITHUB
          })
        );
        return;
      }

      if (!userRes.ok || !reposRes.ok) return;

      const user = await userRes.json();
      const repos = await reposRes.json();
      if (!Array.isArray(repos)) return;

      const portfolioRepo = `${GITHUB_USERNAME}.github.io`;
      const relevantRepos = repos.filter(
        (r) =>
          r &&
          r.name !== GITHUB_USERNAME &&
          r.name !== portfolioRepo &&
          (!r.fork || r.name === 'Monitoring-System')
      );

      const languages = {};
      relevantRepos.forEach((r) => {
        if (r.language) {
          languages[r.language] = (languages[r.language] || 0) + 1;
        }
      });

      const topRecent = relevantRepos.slice(0, 3).map((r) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        html_url: r.html_url,
        pushed_at: r.pushed_at || r.updated_at
      }));

      const freshData = {
        public_repos: user.public_repos ?? FALLBACK_GITHUB.public_repos,
        followers: user.followers ?? FALLBACK_GITHUB.followers,
        following: user.following ?? FALLBACK_GITHUB.following,
        repos: topRecent.length ? topRecent : FALLBACK_GITHUB.repos,
        languages: Object.keys(languages).length ? languages : FALLBACK_GITHUB.languages
      };

      safeStorageSet(
        GH_CACHE_KEY,
        JSON.stringify({
          expiresAt: now + GH_CACHE_TTL_MS,
          data: freshData
        })
      );
      renderGitHubSection(freshData, 'Synced live from GitHub API');
    } catch {
      // Fallback or cached snapshot already rendered cleanly
    } finally {
      if (timeoutId !== null) clearTimeout(timeoutId);
    }
  }

  syncGitHubLive();

  /* ------------------------------------------------------------------------
   * Copy Email (with race-free timer + legacy textarea fallback)
   * ---------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');
  let copyTimer = null;

  function showCopyFeedback(msg) {
    if (!copyFeedback) return;
    copyFeedback.textContent = msg;
    if (copyTimer !== null) clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyFeedback.textContent = '';
      copyTimer = null;
    }, 2400);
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

  copyBtn?.addEventListener('click', async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(CONTACT_EMAIL);
        showCopyFeedback('Email copied!');
        return;
      }
    } catch {
      // Fall through to legacy textarea copy
    }
    showCopyFeedback(legacyCopy(CONTACT_EMAIL) ? 'Email copied!' : `Copy: ${CONTACT_EMAIL}`);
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
