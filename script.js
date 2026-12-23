(() => {
  'use strict';

  const GITHUB_USERNAME = 'Himanshur-debug';
  const CONTACT_EMAIL = 'himanshu.rattan01@gmail.com';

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
        description: 'TravelGO 2.0 — Cross-platform Flutter (Android + iOS) travel planner with Riverpod & OWASP MASVS security hardening',
        language: 'Dart',
        html_url: 'https://github.com/Himanshur-debug/Travel_planner_init',
        updated_at: '2026-12-22T21:45:47Z'
      },
      {
        name: 'Monitoring-System',
        description: 'Async TLS WebSocket (wss://) C++ / Qt5-Qt6 client-server telemetry suite with Boost.Beast, OpenSSL & MySQL',
        language: 'C++',
        html_url: 'https://github.com/Himanshur-debug/Monitoring-System',
        updated_at: '2026-12-22T07:31:38Z'
      },
      {
        name: 'ChatCLI-SP-',
        description: 'Hardened C++17 event-driven poll() LAN chat with HMAC-SHA256 auth and zero-dependency interactive Terminal UI',
        language: 'C++',
        html_url: 'https://github.com/Himanshur-debug/ChatCLI-SP-',
        updated_at: '2026-12-22T06:36:42Z'
      }
    ],
    languages: {
      'C++': 6,
      JavaScript: 2,
      Dart: 1,
      Python: 1,
      CSS: 1,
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
   * Theme Toggle (Dark / Light with localStorage persistence)
   * ---------------------------------------------------------------------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');

  const storedTheme = localStorage.getItem('himanshu-theme');
  if (storedTheme === 'light' || storedTheme === 'dark') {
    root.setAttribute('data-theme', storedTheme);
  }

  themeToggle?.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('himanshu-theme', next);
  });

  /* ------------------------------------------------------------------------
   * Mobile Menu Drawer
   * ---------------------------------------------------------------------- */
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  menuToggle?.addEventListener('click', () => {
    const isOpen = !mobileDrawer.hidden;
    mobileDrawer.hidden = isOpen;
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      menuToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  /* ------------------------------------------------------------------------
   * Role Typer Animation (Zero External Dependency)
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
      ghost.setAttribute('aria-hidden', 'true');
      ghost.textContent = `${role}\u00A0`;
      track.insertBefore(ghost, sizerEl.nextSibling);
    });
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (typedEl && !prefersReducedMotion) {
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let deleting = false;

    const tick = () => {
      const current = roles[roleIdx];
      if (!deleting) {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          deleting = true;
          setTimeout(tick, 2200);
          return;
        }
        setTimeout(tick, 50);
      } else {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 26);
      }
    };

    setTimeout(() => {
      deleting = true;
      tick();
    }, 2400);
  }

  /* ------------------------------------------------------------------------
   * Projects Rendering, Filtering & Modal
   * ---------------------------------------------------------------------- */
  const projectsGrid = document.getElementById('projects-grid');
  const filterButtons = document.querySelectorAll('.filter-btn');
  const modalBackdrop = document.getElementById('project-modal');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalDesc = document.getElementById('modal-desc');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalTags = document.getElementById('modal-tags');
  const modalRepoLink = document.getElementById('modal-repo-link');
  const modalClose = document.getElementById('modal-close');
  const modalDismiss = document.getElementById('modal-dismiss-btn');

  let lastFocusedTrigger = null;

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const list =
      filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

    projectsGrid.innerHTML = list
      .map(
        (project) => `
      <article class="project-card" data-project-id="${project.id}">
        <div class="project-card-top">
          <span class="project-meta">${project.categoryLabel}</span>
          ${project.featured ? '<span class="project-featured-tag">Featured</span>' : ''}
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.summary}</p>
        <div class="project-tags">
          ${project.tags.map((t) => `<span class="project-tag">${t}</span>`).join('')}
        </div>
        <div class="project-actions">
          <a href="${project.repoUrl}" target="_blank" rel="noopener noreferrer" class="project-link">
            <span>Source Code</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M7 17L17 7M7 7h10v10"></path>
            </svg>
          </a>
          <button type="button" class="details-btn" data-open-modal="${project.id}">
            Details &rarr;
          </button>
        </div>
      </article>
    `
      )
      .join('');
  }

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !modalBackdrop) return;

    lastFocusedTrigger = triggerEl || null;
    modalCategory.textContent = project.categoryLabel;
    modalTitle.textContent = project.title;
    modalDesc.textContent = project.summary;
    modalHighlights.innerHTML = project.highlights.map((h) => `<li>${h}</li>`).join('');
    modalTags.innerHTML = project.tags
      .map((t) => `<span class="project-tag">${t}</span>`)
      .join('');
    modalRepoLink.href = project.repoUrl;

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose?.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = '';
    lastFocusedTrigger?.focus();
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      renderProjects(btn.dataset.filter);
    });
  });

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
    if (e.key === 'Escape') closeProjectModal();
  });

  renderProjects('all');

  /* ------------------------------------------------------------------------
   * Live GitHub Telemetry (with immediate fallback rendering)
   * ---------------------------------------------------------------------- */
  function renderGitHubSection(data, isLive) {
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
    if (statusEl) {
      statusEl.textContent = isLive ? 'Synced live from GitHub API' : 'Cached GitHub snapshot';
    }

    const entries = Object.entries(data.languages)
      .filter(([lang]) => lang && lang !== 'Hack')
      .sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((sum, [, count]) => sum + count, 0) || 1;

    if (topLangsEl && entries.length) {
      topLangsEl.textContent = entries
        .slice(0, 4)
        .map(([l]) => l)
        .join(', ');
    }

    if (langBarEl && langLegendEl) {
      langBarEl.innerHTML = entries
        .map(([lang, count]) => {
          const pct = ((count / total) * 100).toFixed(1);
          const color = LANG_COLORS[lang] || LANG_COLORS.Other;
          return `<div class="gh-lang-segment" style="width:${pct}%;background:${color};" title="${lang}: ${pct}%"></div>`;
        })
        .join('');

      langLegendEl.innerHTML = entries
        .map(([lang, count]) => {
          const pct = Math.round((count / total) * 100);
          const color = LANG_COLORS[lang] || LANG_COLORS.Other;
          return `
            <span class="gh-legend-item">
              <span class="gh-legend-swatch" style="background:${color};"></span>
              <span>${lang} (${pct}%)</span>
            </span>
          `;
        })
        .join('');
    }

    if (recentReposEl) {
      recentReposEl.innerHTML = data.repos
        .slice(0, 3)
        .map((repo) => {
          const updated = repo.updated_at
            ? new Date(repo.updated_at).toLocaleDateString('en-US', {
                month: 'short',
                year: 'numeric'
              })
            : '';
          const desc =
            repo.description && repo.description.trim()
              ? repo.description
              : 'Public software engineering repository on GitHub.';
          return `
            <a href="${repo.html_url}" target="_blank" rel="noopener noreferrer" class="gh-repo-tile">
              <span class="gh-repo-name">${repo.name} &nearr;</span>
              <p class="gh-repo-desc">${desc}</p>
              <div class="gh-repo-foot">
                <span>${repo.language || 'Code'}</span>
                <span>Updated ${updated}</span>
              </div>
            </a>
          `;
        })
        .join('');
    }
  }

  renderGitHubSection(FALLBACK_GITHUB, false);

  async function syncGitHubLive() {
    try {
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}`),
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=pushed&per_page=30`)
      ]);
      if (!userRes.ok || !reposRes.ok) return;

      const user = await userRes.json();
      const repos = await reposRes.json();
      if (!Array.isArray(repos)) return;

      const languages = {};
      repos.forEach((r) => {
        if (r.language) {
          languages[r.language] = (languages[r.language] || 0) + 1;
        }
      });

      const ownRepos = repos
        .filter((r) => r.name !== GITHUB_USERNAME && r.name !== `${GITHUB_USERNAME}.github.io`)
        .slice(0, 3);

      renderGitHubSection(
        {
          public_repos: user.public_repos ?? FALLBACK_GITHUB.public_repos,
          followers: user.followers ?? FALLBACK_GITHUB.followers,
          following: user.following ?? FALLBACK_GITHUB.following,
          repos: ownRepos.length ? ownRepos : FALLBACK_GITHUB.repos,
          languages: Object.keys(languages).length ? languages : FALLBACK_GITHUB.languages
        },
        true
      );
    } catch {
      // Fallback snapshot already rendered cleanly
    }
  }

  syncGitHubLive();

  /* ------------------------------------------------------------------------
   * Copy Email button & Active Nav Highlight & Scroll Reveal
   * ---------------------------------------------------------------------- */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyFeedback = document.getElementById('copy-feedback');

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      copyFeedback.textContent = 'Email copied!';
    } catch {
      copyFeedback.textContent = CONTACT_EMAIL;
    }
    setTimeout(() => {
      if (copyFeedback) copyFeedback.textContent = '';
    }, 2400);
  });

  const yearEl = document.getElementById('current-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const revealEls = document.querySelectorAll('.reveal');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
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

  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }
})();
