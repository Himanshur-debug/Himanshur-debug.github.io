#!/usr/bin/env node
/**
 * Comprehensive verification suite for Himanshur-debug.github.io (v3 BDD).
 * Usage:
 *   node scripts/verify-portfolio.mjs                      # Full gate (requires built bundle)
 *   node scripts/verify-portfolio.mjs --allow-missing-bundle # Wave A pre-build gate
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import zlib from 'node:zlib';

const __filename = fileURLToPath(import.meta.url);
const REPO_ROOT = path.resolve(path.dirname(__filename), '..');
const ALLOW_MISSING_BUNDLE = process.argv.includes('--allow-missing-bundle');

const BUNDLE_TARGET_GZIP_BYTES = 320 * 1024;
const BUNDLE_MAX_GZIP_BYTES = 380 * 1024;

const REQUIRED_EXPORTS = [
  'destroy',
  'destroyCarousel',
  'destroyHero',
  'goToProject',
  'initCarouselScene',
  'initHeroScene',
  'setCarouselPaused',
  'setHeroPaused',
  'stepCarousel',
  'updateProjects',
  'updateTheme'
];

let passed = 0;
let warnings = 0;
const failures = [];

function check(label, fn) {
  try {
    fn();
    passed += 1;
    console.log(`PASS  ${label}`);
  } catch (err) {
    failures.push({ label, error: err instanceof Error ? err.message : String(err) });
    console.error(`FAIL  ${label}\n      ${err instanceof Error ? err.message : String(err)}`);
  }
}

function warn(label) {
  warnings += 1;
  console.warn(`WARN  ${label}`);
}

function readText(relPath) {
  return fs.readFileSync(path.join(REPO_ROOT, relPath), 'utf8');
}

function exists(relPath) {
  return fs.existsSync(path.join(REPO_ROOT, relPath));
}

/**
 * Strips comments and string/template literals from JS source so checks only
 * inspect executable tokens (prevents false positives on descriptive text).
 */
function stripCommentsAndStrings(source) {
  const tokenRegex =
    /\/\*[\s\S]*?\*\/|\/\/[^\r\n]*|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|`(?:\\.|[^`\\])*`/g;
  return source.replace(tokenRegex, (match) => {
    if (match.startsWith('/*') || match.startsWith('//')) return ' ';
    return '""';
  });
}

/**
 * Extracts a function body using balanced brace matching.
 */
function extractFunctionSource(source, fnName) {
  const marker = `function ${fnName}(`;
  const start = source.indexOf(marker);
  assert.notEqual(start, -1, `Could not find function ${fnName}`);
  const braceStart = source.indexOf('{', start);
  assert.notEqual(braceStart, -1, `Could not find opening brace for ${fnName}`);
  let depth = 0;
  for (let i = braceStart; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === '{') depth += 1;
    else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        return source.slice(start, i + 1);
      }
    }
  }
  throw new Error(`Unclosed function body for ${fnName}`);
}

function loadPureHelpersFromScript(scriptSource) {
  const names = [
    'safeHttpsUrl',
    'isOwnedGitHubUrl',
    'extractRepoKey',
    'formatTelemetryDate',
    'toNonNegInt',
    'isValidIsoDate',
    'clampBackoffMs',
    'normalizeTelemetryEntry',
    'buildTelemetryMap',
    'validateTelemetryCache'
  ];
  const snippets = names.map((n) => extractFunctionSource(scriptSource, n)).join('\n');
  const wrapped = `
    const GITHUB_USERNAME = 'Himanshur-debug';
    const GH_CACHE_TTL_MS = 15 * 60 * 1000;
    const GH_BACKOFF_MIN_MS = 60 * 1000;
    const GH_BACKOFF_MAX_MS = 60 * 60 * 1000;
    const UTC_MONTH_YEAR_FMT = new Intl.DateTimeFormat('en-US', {
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC'
    });
    ${snippets}
    ({ ${names.join(', ')} });
  `;
  return vm.runInNewContext(wrapped, { URL, Date, Intl, Number, Math, Object, Array, String });
}

function loadPureHelpersFromLumeScenes(lumeSource) {
  const names = ['safeHttpsUrl', 'extractRepoKey'];
  const snippets = names.map((n) => extractFunctionSource(lumeSource, n)).join('\n');
  const wrapped = `
    const FORBIDDEN_REPO_KEYS = new Set(['__proto__', 'constructor', 'prototype']);
    ${snippets}
    ({ ${names.join(', ')} });
  `;
  return vm.runInNewContext(wrapped, { URL, String, Set });
}

function checkJsSyntax(relPath) {
  const absPath = path.join(REPO_ROOT, relPath);
  execFileSync(process.execPath, ['--check', absPath], { stdio: 'pipe' });
}

/* --------------------------------------------------------------------------
 * 1. Base Files, Hygiene & Vite Configuration
 * ------------------------------------------------------------------------ */
check('Required platform base files exist (.nojekyll, .gitignore, package.json, vite.config.js)', () => {
  for (const file of ['.nojekyll', '.gitignore', 'package.json', 'vite.config.js', 'theme-init.js', 'script.js']) {
    assert.ok(exists(file), `Missing required file: ${file}`);
  }
});

check('.gitignore excludes node_modules/', () => {
  const gi = readText('.gitignore');
  assert.match(gi, /(?:^|\r?\n)node_modules\/?(?:\r?\n|$)/, '.gitignore must ignore node_modules/');
});

check('package.json pins exact lume & classy-solid override and node >=18', () => {
  const pkg = JSON.parse(readText('package.json'));
  assert.equal(pkg.dependencies?.lume, '0.3.0-alpha.46', 'lume must be pinned to 0.3.0-alpha.46');
  assert.equal(pkg.overrides?.['classy-solid'], '0.4.3', 'classy-solid override must be pinned to 0.4.3');
  assert.equal(pkg.engines?.node, '>=18', 'package.json must declare engines.node >=18');
});

check('vite.config.js enforces safe legacy GitHub Pages bundle flags', () => {
  const cfg = readText('vite.config.js');
  assert.match(cfg, /emptyOutDir\s*:\s*false/, 'vite.config.js must set emptyOutDir: false');
  assert.match(cfg, /base\s*:\s*['"]\.\/['"]/, 'vite.config.js must set base: "./"');
  assert.match(cfg, /copyPublicDir\s*:\s*false/, 'vite.config.js must set copyPublicDir: false');
  assert.match(cfg, /inlineDynamicImports\s*:\s*true/, 'vite.config.js must set inlineDynamicImports: true');
  assert.match(cfg, /sourcemap\s*:\s*false/, 'vite.config.js must set sourcemap: false');
  assert.match(cfg, /process\.env\.NODE_ENV/, 'vite.config.js must define process.env.NODE_ENV');
});

/* --------------------------------------------------------------------------
 * 2. JavaScript Syntax Checks
 * ------------------------------------------------------------------------ */
for (const file of ['theme-init.js', 'script.js', 'vite.config.js']) {
  check(`JS syntax valid: ${file}`, () => checkJsSyntax(file));
}

if (exists('src/lume-scenes.js')) {
  check('JS syntax valid: src/lume-scenes.js', () => checkJsSyntax('src/lume-scenes.js'));
} else if (ALLOW_MISSING_BUNDLE) {
  warn('Skipping src/lume-scenes.js (not yet created — --allow-missing-bundle)');
} else {
  check('src/lume-scenes.js exists', () => {
    assert.fail('src/lume-scenes.js is missing');
  });
}

if (exists('assets/lume-scenes.js')) {
  check('JS syntax valid: assets/lume-scenes.js', () => checkJsSyntax('assets/lume-scenes.js'));
} else if (ALLOW_MISSING_BUNDLE) {
  warn('Skipping assets/lume-scenes.js (not yet built — --allow-missing-bundle)');
} else {
  check('assets/lume-scenes.js exists', () => {
    assert.fail('assets/lume-scenes.js is missing (run npm run build)');
  });
}

/* --------------------------------------------------------------------------
 * 3. Runtime Source Security Audit (Zero innerHTML / Unsafe Sinks)
 * ------------------------------------------------------------------------ */
const forbiddenRuntimePatterns = [
  { name: 'innerHTML', regex: /\.\s*innerHTML\b/ },
  { name: 'outerHTML', regex: /\.\s*outerHTML\b/ },
  { name: 'insertAdjacentHTML', regex: /\.\s*insertAdjacentHTML\s*\(/ },
  { name: 'document.write', regex: /\bdocument\s*\.\s*write(?:ln)?\s*\(/ },
  { name: 'eval()', regex: /\beval\s*\(/ },
  { name: 'new Function', regex: /\bnew\s+Function\b/ },
  { name: 'globalThis[eval]', regex: /globalThis\s*\[\s*""\s*\]/ }
];

const runtimeFilesToAudit = ['theme-init.js', 'script.js'];
if (exists('src/lume-scenes.js')) runtimeFilesToAudit.push('src/lume-scenes.js');

for (const file of runtimeFilesToAudit) {
  check(`Zero unsafe HTML/eval sinks in ${file}`, () => {
    const codeOnly = stripCommentsAndStrings(readText(file));
    for (const { name, regex } of forbiddenRuntimePatterns) {
      assert.ok(!regex.test(codeOnly), `Forbidden sink "${name}" found in ${file}`);
    }
    assert.ok(!/globalThis\s*\[\s*['"]eval['"]\s*\]/.test(readText(file)), `Found globalThis['eval'] in ${file}`);
  });
}

/* --------------------------------------------------------------------------
 * 4. Built Bundle Security, Exports & Size Budget Audit
 * ------------------------------------------------------------------------ */
if (exists('assets/lume-scenes.js')) {
  const bundleText = readText('assets/lume-scenes.js');
  const bundleBuf = fs.readFileSync(path.join(REPO_ROOT, 'assets/lume-scenes.js'));
  const gzipBytes = zlib.gzipSync(bundleBuf).length;

  check('Built bundle assets/lume-scenes.js passes static security scan', () => {
    assert.ok(!/\beval\s*\(/.test(bundleText), 'Found eval( in assets/lume-scenes.js');
    assert.ok(!/\bnew\s+Function\b/.test(bundleText), 'Found new Function in assets/lume-scenes.js');
    assert.ok(!/(?<![a-zA-Z0-9_$])Function\s*\(/.test(bundleText), 'Found bare Function( call in bundle');
    assert.ok(!/globalThis\s*\[\s*['"]eval['"]\s*\]/.test(bundleText), "Found globalThis['eval'] in bundle");
    assert.ok(!/process\.env\.NODE_ENV/.test(bundleText), 'Found raw process.env.NODE_ENV in bundle');
    assert.ok(!/staticStyle\.innerHTML|instanceStyle\.innerHTML/.test(bundleText), 'Found LumeElement inline style innerHTML in bundle');
    assert.ok(bundleText.includes('adoptedStyleSheets'), 'Bundle must use adoptedStyleSheets for strict style-src CSP');
    const forbiddenCdns = [
      'cdn.jsdelivr.net',
      'unpkg.com',
      'cdnjs.cloudflare.com',
      'esm.sh',
      'ga.jspm.io'
    ];
    for (const host of forbiddenCdns) {
      assert.ok(!bundleText.includes(host), `Found external CDN host "${host}" in bundle`);
    }
  });

  check('Built bundle exports all 11 required ES module contract functions', () => {
    const exportMatch = bundleText.match(/export\s*\{([\s\S]*?)\}\s*;?\s*$/);
    assert.ok(exportMatch, 'Could not find trailing export { ... } block in assets/lume-scenes.js');
    const exportedNames = new Set(
      exportMatch[1]
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
        .map((part) => {
          const alias = part.split(/\s+as\s+/i);
          return (alias[1] || alias[0]).trim();
        })
    );
    for (const name of REQUIRED_EXPORTS) {
      assert.ok(exportedNames.has(name), `Missing required export "${name}" in assets/lume-scenes.js`);
    }
  });

  check(`Built bundle gzipped size within hard ceiling (<= 380 KiB)`, () => {
    const rawKiB = (bundleBuf.length / 1024).toFixed(1);
    const gzipKiB = (gzipBytes / 1024).toFixed(1);
    console.log(`      Bundle size: ${rawKiB} KiB raw / ${gzipKiB} KiB gzipped`);
    if (gzipBytes > BUNDLE_TARGET_GZIP_BYTES && gzipBytes <= BUNDLE_MAX_GZIP_BYTES) {
      warn(`Bundle gzipped size ${gzipKiB} KiB exceeds target 320 KiB (below hard alert 380 KiB)`);
    }
    assert.ok(
      gzipBytes <= BUNDLE_MAX_GZIP_BYTES,
      `Bundle gzipped size ${gzipKiB} KiB exceeds hard ceiling 380 KiB`
    );
  });
}

/* --------------------------------------------------------------------------
 * 5. Full CSP & HTML Security Audit
 * ------------------------------------------------------------------------ */
if (exists('index.html')) {
  const html = readText('index.html');
  check('index.html has exactly one strict CSP meta tag covering all directives', () => {
    const allCspMatches = Array.from(
      html.matchAll(
        /<meta[^>]+http-equiv=["']Content-Security-Policy["'][^>]+content=(?:"([^"]+)"|'([^']+)')[^>]*>/gi
      )
    );
    assert.equal(allCspMatches.length, 1, `Expected exactly 1 CSP meta tag, found ${allCspMatches.length}`);
    const cspValue = allCspMatches[0][1] ?? allCspMatches[0][2] ?? '';
    const directives = new Map();
    cspValue
      .split(';')
      .map((part) => part.trim())
      .filter(Boolean)
      .forEach((part) => {
        const [name, ...values] = part.split(/\s+/);
        directives.set(name.toLowerCase(), values.join(' '));
      });
    assert.equal(directives.get('default-src'), "'self'", `Expected default-src 'self', got: ${directives.get('default-src')}`);
    assert.equal(directives.get('script-src'), "'self'", `Expected script-src 'self', got: ${directives.get('script-src')}`);
    assert.equal(directives.get('style-src'), "'self' https://fonts.googleapis.com", `Unexpected style-src: ${directives.get('style-src')}`);
    assert.equal(directives.get('font-src'), 'https://fonts.gstatic.com', `Unexpected font-src: ${directives.get('font-src')}`);
    assert.equal(directives.get('img-src'), "'self' data:", `Unexpected img-src: ${directives.get('img-src')}`);
    assert.equal(directives.get('connect-src'), 'https://api.github.com', 'Expected connect-src https://api.github.com');
    assert.equal(directives.get('object-src'), "'none'", "Expected object-src 'none'");
    assert.equal(directives.get('base-uri'), "'self'", "Expected base-uri 'self'");
    assert.equal(directives.get('form-action'), "'self'", "Expected form-action 'self'");
    assert.ok(!cspValue.includes("'unsafe-eval'"), 'CSP must not allow unsafe-eval');
    assert.ok(!cspValue.includes("'unsafe-inline'"), 'CSP must not allow unsafe-inline');
  });

  check('index.html has zero inline event handlers or inline executable scripts', () => {
    assert.ok(!/\son[a-z]+\s*=/i.test(html), 'Found inline on*= event handler attribute in index.html');
    const scripts = Array.from(html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi));
    for (const [, attrs, body] of scripts) {
      if (/\bsrc\s*=/i.test(attrs) || body.trim() === '') continue;
      if (/type\s*=\s*["']application\/ld\+json["']/i.test(attrs)) {
        JSON.parse(body); // Ensure structured data is valid JSON
        continue;
      }
      assert.fail(`Found inline executable <script> body in index.html (attrs: ${attrs.trim()})`);
    }
  });

  check('index.html & script.js bump cache-busting query to ?v=10', () => {
    assert.ok(html.includes('theme-init.js?v=10'), 'index.html must reference theme-init.js?v=10');
    assert.ok(html.includes('style.css?v=10'), 'index.html must reference style.css?v=10');
    assert.ok(html.includes('script.js?v=10'), 'index.html must reference script.js?v=10');
    assert.ok(readText('script.js').includes('./assets/lume-scenes.js?v=10'), 'script.js must import ./assets/lume-scenes.js?v=10');
  });

  check('index.html Experience Detail Modal has required ARIA attributes and triggers', () => {
    assert.match(
      html,
      /<div[^>]+id="experience-modal"[^>]+hidden[^>]+role="dialog"[^>]+aria-modal="true"[^>]+aria-labelledby="exp-modal-title"/,
      '#experience-modal must have hidden, role="dialog", aria-modal="true", and aria-labelledby="exp-modal-title"'
    );
    assert.match(html, /data-open-exp="jackson-hewitt"[^>]*aria-haspopup="dialog"/, 'Missing jackson-hewitt dialog trigger');
    assert.match(html, /data-open-exp="incedo"[^>]*aria-haspopup="dialog"/, 'Missing incedo dialog trigger');
  });
}

/* --------------------------------------------------------------------------
 * 6. Pure Unit Tests (extracted directly from script.js & src/lume-scenes.js)
 * ------------------------------------------------------------------------ */
const scriptSource = readText('script.js');
const helpers = loadPureHelpersFromScript(scriptSource);

check('script.js retains Monitoring-System fork exception, v3 key, backoff key & v2 cleanup', () => {
  assert.match(scriptSource, /Monitoring-System/, 'Must keep Monitoring-System retention');
  assert.match(scriptSource, /himanshu-gh-telemetry-v3/, 'Must use v3 cache key');
  assert.match(scriptSource, /himanshu-gh-backoff-until/, 'Must use dedicated backoff key');
  assert.match(scriptSource, /safeStorageRemove\(\s*GH_LEGACY_CACHE_KEY\s*\)/, 'Must clean up v2 cache key');
  assert.match(scriptSource, /per_page=100/, 'Must request per_page=100');
  assert.match(scriptSource, /application\/vnd\.github\+json/, 'Must send Accept: application/vnd.github+json');
});

check('Unit: safeHttpsUrl & isOwnedGitHubUrl validate HTTPS, host, owner, credentials, and port', () => {
  assert.equal(
    helpers.safeHttpsUrl('https://github.com/Himanshur-debug/Nexus-Events', 'github.com'),
    'https://github.com/Himanshur-debug/Nexus-Events'
  );
  assert.equal(helpers.safeHttpsUrl('http://github.com/Himanshur-debug/Nexus-Events', 'github.com'), null);
  assert.equal(helpers.safeHttpsUrl('javascript:alert(1)', 'github.com'), null);
  assert.equal(helpers.safeHttpsUrl('data:text/html,<script>alert(1)</script>', 'github.com'), null);
  assert.equal(helpers.safeHttpsUrl('https://evil.example/Himanshur-debug/Nexus-Events', 'github.com'), null);
  assert.equal(helpers.safeHttpsUrl('https://user:pass@github.com/Himanshur-debug/Nexus-Events', 'github.com'), null);
  assert.equal(helpers.safeHttpsUrl('https://github.com:8443/Himanshur-debug/Nexus-Events', 'github.com'), null);
  assert.equal(helpers.safeHttpsUrl('', 'github.com'), null);
  assert.equal(helpers.safeHttpsUrl(null, 'github.com'), null);
  assert.equal(
    helpers.isOwnedGitHubUrl('https://github.com/Himanshur-debug/Nexus-Events'),
    'https://github.com/Himanshur-debug/Nexus-Events'
  );
  assert.equal(helpers.isOwnedGitHubUrl('https://github.com/other-user/Nexus-Events'), null);
});

check('Unit: extractRepoKey preserves trailing hyphens (ChatCLI-SP-) & rejects invalid URLs', () => {
  assert.equal(
    helpers.extractRepoKey('https://github.com/Himanshur-debug/ChatCLI-SP-'),
    'chatcli-sp-'
  );
  assert.equal(
    helpers.extractRepoKey('https://github.com/Himanshur-debug/Nexus-Events.git'),
    'nexus-events'
  );
  assert.equal(
    helpers.extractRepoKey('https://github.com/Himanshur-debug/Monitoring-System'),
    'monitoring-system'
  );
  assert.equal(helpers.extractRepoKey('https://github.com/Himanshur-debug/Nexus-Events/issues'), null);
  assert.equal(helpers.extractRepoKey('https://user:pass@github.com/Himanshur-debug/ChatCLI-SP-'), null);
  assert.equal(helpers.extractRepoKey('https://github.com:443/Himanshur-debug/ChatCLI-SP-'), 'chatcli-sp-');
  assert.equal(helpers.extractRepoKey('https://github.com/Himanshur-debug/__proto__'), null);
  assert.equal(helpers.extractRepoKey('http://github.com/Himanshur-debug/ChatCLI-SP-'), null);
});

if (exists('src/lume-scenes.js')) {
  check('Unit: src/lume-scenes.js safeHttpsUrl & extractRepoKey parity with script.js', () => {
    const lumeHelpers = loadPureHelpersFromLumeScenes(readText('src/lume-scenes.js'));
    const urlCases = [
      'https://github.com/Himanshur-debug/ChatCLI-SP-',
      'https://github.com/Himanshur-debug/Nexus-Events.git',
      'https://github.com/Himanshur-debug/Monitoring-System',
      'http://github.com/Himanshur-debug/ChatCLI-SP-',
      'javascript:alert(1)',
      'https://user:pass@github.com/Himanshur-debug/Nexus-Events',
      'https://github.com:8443/Himanshur-debug/Nexus-Events',
      ''
    ];
    for (const url of urlCases) {
      assert.equal(
        lumeHelpers.safeHttpsUrl(url, 'github.com'),
        helpers.safeHttpsUrl(url, 'github.com'),
        `safeHttpsUrl mismatch for ${url}`
      );
      assert.equal(
        lumeHelpers.extractRepoKey(url),
        helpers.extractRepoKey(url),
        `extractRepoKey mismatch for ${url}`
      );
    }
  });
}

check('Unit: validateTelemetryCache enforces schema, owner & prototype-safe maps', () => {
  const valid = helpers.validateTelemetryCache({
    expiresAt: Date.now() + 60000,
    data: {
      public_repos: 15,
      followers: 5,
      following: 16,
      repos: [
        {
          name: 'ChatCLI-SP-',
          description: 'Hardened chat',
          language: 'C++',
          html_url: 'https://github.com/Himanshur-debug/ChatCLI-SP-',
          pushed_at: '2026-12-22T06:36:42Z'
        }
      ],
      languages: { 'C++': 4, Java: 1 }
    },
    telemetry: {
      'chatcli-sp-': {
        stars: 3,
        forks: 1,
        language: 'C++',
        pushedAt: '2026-12-22T06:36:42Z',
        url: 'https://github.com/Himanshur-debug/ChatCLI-SP-'
      },
      __proto__: {
        stars: 99,
        forks: 99,
        url: 'https://github.com/Himanshur-debug/evil'
      }
    }
  });
  assert.ok(valid, 'Expected valid v3 cache to pass');
  assert.equal(Object.getPrototypeOf(valid.telemetry), null, 'telemetry must be Object.create(null)');
  assert.equal(Object.getPrototypeOf(valid.data.languages), null, 'languages must be Object.create(null)');
  assert.equal(valid.telemetry['chatcli-sp-'].stars, 3);
  assert.equal(valid.telemetry['evil'], undefined);

  assert.equal(helpers.validateTelemetryCache(null), null);
  assert.equal(helpers.validateTelemetryCache({ expiresAt: -1, data: {} }), null);
  assert.equal(
    helpers.validateTelemetryCache({
      expiresAt: 123,
      data: { public_repos: -1, followers: 0, following: 0, repos: [], languages: {} }
    }),
    null
  );
  assert.equal(
    helpers.validateTelemetryCache({
      expiresAt: 123,
      data: {
        public_repos: 1,
        followers: 0,
        following: 0,
        repos: [{ name: 'Bad', html_url: 'https://github.com/other-user/Repo' }],
        languages: {}
      }
    }),
    null
  );
});

check('Unit: clampBackoffMs prefers Retry-After and clamps 403/429 backoff to [60_000, 3_600_000] ms', () => {
  const now = 1_700_000_000_000;
  assert.equal(helpers.clampBackoffMs(String(Math.floor(now / 1000) - 10), now), 60_000);
  assert.equal(helpers.clampBackoffMs(String(Math.floor(now / 1000) + 10), now), 60_000);
  assert.equal(helpers.clampBackoffMs(String(Math.floor(now / 1000) + 300), now), 300_000);
  assert.equal(helpers.clampBackoffMs(String(Math.floor(now / 1000) + 99999), now), 3_600_000);
  assert.equal(helpers.clampBackoffMs(String(Math.floor(now / 1000) + 300), now, '120'), 120_000);
  assert.equal(helpers.clampBackoffMs('', now, '5'), 60_000);
  assert.equal(helpers.clampBackoffMs('', now, '99999'), 3_600_000);
  assert.equal(helpers.clampBackoffMs('', now), 900_000);
  assert.equal(helpers.clampBackoffMs('not-a-number', now), 900_000);
});

check('Unit: formatTelemetryDate uses UTC month/year and returns null for invalid dates', () => {
  assert.equal(helpers.formatTelemetryDate('2026-12-22T07:31:38Z'), 'Dec 2026');
  assert.equal(helpers.formatTelemetryDate('2027-01-01T00:00:00Z'), 'Jan 2027');
  assert.equal(helpers.formatTelemetryDate('invalid-date'), null);
  assert.equal(helpers.formatTelemetryDate(''), null);
  assert.equal(helpers.formatTelemetryDate(null), null);
});

check('script.js enforces modal mutual exclusion, unified keyboard trap, inert state & focus restoration', () => {
  const openProjectSrc = extractFunctionSource(scriptSource, 'openProjectModal');
  const openEmailSrc = extractFunctionSource(scriptSource, 'openEmailModal');
  const openExpSrc = extractFunctionSource(scriptSource, 'openExperienceModal');
  const closeExpSrc = extractFunctionSource(scriptSource, 'closeExperienceModal');
  const syncOverlaySrc = extractFunctionSource(scriptSource, 'syncModalOverlayState');
  const trapSrc = extractFunctionSource(scriptSource, 'trapFocusInDialog');

  assert.match(openProjectSrc, /closeAllModals\(\{\s*restoreFocus:\s*false\s*\}\)/, 'openProjectModal must close other modals');
  assert.match(openEmailSrc, /closeAllModals\(\{\s*restoreFocus:\s*false\s*\}\)/, 'openEmailModal must close other modals');
  assert.match(openExpSrc, /closeAllModals\(\{\s*restoreFocus:\s*false\s*\}\)/, 'openExperienceModal must close other modals');
  assert.match(openExpSrc, /syncModalOverlayState\(\)/, 'openExperienceModal must sync overlay/inert/scene state');
  assert.match(closeExpSrc, /syncModalOverlayState\(\)/, 'closeExperienceModal must sync overlay/inert/scene state');
  assert.match(closeExpSrc, /data-open-exp=/, 'closeExperienceModal must support [data-open-exp] focus restoration fallback');
  assert.match(syncOverlaySrc, /state\.modalOpen\s*=\s*anyOpen/, 'syncModalOverlayState must update state.modalOpen');
  assert.match(syncOverlaySrc, /setBackgroundInert\(anyOpen\)/, 'syncModalOverlayState must toggle setBackgroundInert');
  assert.match(syncOverlaySrc, /syncSceneRunState\(\)/, 'syncModalOverlayState must pause/resume 3D scene');
  assert.match(trapSrc, /e\.shiftKey/, 'trapFocusInDialog must handle Shift+Tab');
  assert.match(trapSrc, /!dialog\.contains\(active\)/, 'trapFocusInDialog must recover if focus escapes dialog');
});

console.log(`\nSummary: ${passed} passed, ${warnings} warning(s), ${failures.length} failed.`);
if (failures.length > 0) {
  process.exitCode = 1;
}
