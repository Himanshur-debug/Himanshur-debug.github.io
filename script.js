(() => {
  'use strict';

  const GITHUB_USERNAME = 'Himanshur-debug';
  const CONTACT_EMAIL = 'himanshu.rattan01@gmail.com';

  /* ------------------------------------------------------------------------
   * Curated Project Catalog (aligned with Himanshu Rattan's resume & GitHub)
   * ---------------------------------------------------------------------- */
  const PROJECTS = [
    {
      id: 'nexus-events',
      title: 'NexusEvents — Event Management System',
      category: 'fullstack',
      categoryLabel: 'Full-Stack Platform',
      featured: true,
      summary:
        'End-to-end event booking and hosting platform built with Java Spring Boot MVC and React, featuring 30+ stateless JWT-secured REST APIs, normalized MySQL, and real-time payments.',
      repoUrl: 'https://github.com/Himanshur-debug/Nexus-Events',
      tags: ['Spring Boot', 'Java (J2EE)', 'React', 'MySQL', 'Spring Security', 'JWT', 'RazorPay / Stripe', 'Cloudinary', 'JUnit'],
      highlights: [
        'Implemented 30+ stateless RESTful APIs secured with Spring Security and JWT across Customer, Host Studio, and Admin roles.',
        'Normalized relational MySQL schema for fast retrieval alongside strict OOP architecture and MVC layering.',
        'Integrated RazorPay / Stripe APIs for real-time ticketing payments and Cloudinary for cloud media storage.',
        'Validated core backend components with JUnit test suites and MockMvc integration tests.'
      ]
    },
    {
      id: 'sys-monitor',
      title: 'SYS-MONITOR — Multi-Client System Monitor',
      category: 'systems',
      categoryLabel: 'C++ Systems & Networking',
      featured: true,
      summary:
        'Terminal-based Linux client-server network monitoring engine built with C++11, Boost.Asio, and multithreading — engineered to monitor 1,000+ concurrent clients with SSL & SQL logging.',
      repoUrl: 'https://github.com/Himanshur-debug/Monitoring-System',
      tags: ['C++11', 'C', 'Boost.Asio', 'CMake', 'Multithreading', 'SSL', 'TCP/IP', 'SQL', 'Linux'],
      highlights: [
        'Engineered concurrent multithreaded client-server communication on Linux using C++11 and Boost.Asio.',
        'Persists client machine stats and system logs in SQL with automated threshold flag generation and alert notifications.',
        'Built over HTTP and TCP/IP networking protocols with integrated SSL encryption for secure data transmission.'
      ]
    },
    {
      id: 'chat-cli-sp',
      title: 'ChatCLI-SP',
      category: 'systems',
      categoryLabel: 'C++ Socket Programming',
      featured: false,
      summary:
        'Real-time peer-to-peer command-line chat application across devices on the same network, engineered from scratch using raw C++ Socket Programming.',
      repoUrl: 'https://github.com/Himanshur-debug/ChatCLI-SP-',
      tags: ['C++', 'Sockets', 'TCP/IP', 'Networking', 'CLI'],
      highlights: [
        'Direct TCP socket lifecycle management without external networking frameworks.',
        'Enables low-latency local network messaging between terminals on separate devices.',
        'Clean CLI protocol designed for straightforward deployment and debugging.'
      ]
    },
    {
      id: 'banking-system-cpp',
      title: 'Banking System Engine',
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
      id: 'travel-planner',
      title: 'Travelling App (Android)',
      category: 'web-mobile',
      categoryLabel: 'Android & Cloud',
      featured: false,
      summary:
        'Android travel journal and expense management application integrating Firebase authentication, Google Maps nearby discovery, and email OTP password recovery.',
      repoUrl: 'https://github.com/Himanshur-debug/Travel_planner_init',
      tags: ['Java', 'Android Studio', 'Firebase', 'Google Maps API'],
      highlights: [
        'Photo and note posting allows travelers to document trips and revisit memories.',
        'Built-in Expense Calculator tracks and summarizes trip budgets in real time.',
        'Google Maps API surfaces nearby points of interest alongside secure Firebase auth and OTP reset.'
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
      id: 'mail-validator',
      title: 'Mail Validator',
      category: 'web-mobile',
      categoryLabel: 'Frontend Web App',
      featured: false,
      summary:
        'Responsive web application integrating an external email validation API to deliver instant deliverability and format diagnostics.',
      repoUrl: 'https://github.com/Himanshur-debug/Mail_Validator',
      tags: ['HTML5', 'CSS3', 'JavaScript', 'REST API'],
      highlights: [
        'Asynchronous form submission and dynamic DOM updates for real-time validation results.',
        'Responsive layout engineered with clean CSS media queries for desktop and mobile.'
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
        name: 'Nexus-Events',
        description: 'Full-stack event discovery, ticketing & management platform (Spring Boot 3 + React 19)',
        language: 'JavaScript',
        html_url: 'https://github.com/Himanshur-debug/Nexus-Events',
        updated_at: '2025-08-11T07:29:42Z'
      },
      {
        name: 'ShellPractice',
        description: 'Practicing structured shell scripting patterns and Linux automation',
        language: 'Shell',
        html_url: 'https://github.com/Himanshur-debug/ShellPractice',
        updated_at: '2025-07-01T05:18:32Z'
      },
      {
        name: 'ChatCLI-SP-',
        description: 'CLI-based chat application between devices on the same network using Socket Programming',
        language: 'C++',
        html_url: 'https://github.com/Himanshur-debug/ChatCLI-SP-',
        updated_at: '2024-11-15T05:54:18Z'
      }
    ],
    languages: {
      'C++': 6,
      HTML: 2,
      JavaScript: 1,
      Java: 1,
      Shell: 1,
      CSS: 1
    }
  };

  const LANG_COLORS = {
    'C++': '#00599C',
    'C#': '#239120',
    JavaScript: '#F59E0B',
    TypeScript: '#3178C6',
    Java: '#EA580C',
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
  const roles = [
    '.NET Core & Microservices Developer',
    'C++ Systems & Linux Networking Engineer',
    'Full-Stack Engineer (Spring Boot · React · Node)',
    'AWS Certified Cloud Practitioner'
  ];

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
        fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`)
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
        .filter((r) => !r.fork && r.name !== GITHUB_USERNAME)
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
