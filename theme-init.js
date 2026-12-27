/* Synchronous pre-paint theme & progressive-enhancement initializer (zero FOUC, CSP-safe) */
(() => {
  const root = document.documentElement;
  root.classList.add('js-ready');

  let theme = null;
  try {
    theme = window.localStorage.getItem('himanshu-theme');
  } catch {
    theme = null;
  }

  const hasMatchMedia = typeof window.matchMedia === 'function';

  if (theme !== 'light' && theme !== 'dark') {
    const prefersLight =
      hasMatchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    theme = prefersLight ? 'light' : 'dark';
  }

  root.setAttribute('data-theme', theme);

  if (hasMatchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.setAttribute('data-reduced-motion', 'true');
  } else {
    root.removeAttribute('data-reduced-motion');
  }
})();
