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
  if (theme !== 'light' && theme !== 'dark') {
    const prefersLight =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-color-scheme: light)').matches;
    theme = prefersLight ? 'light' : 'dark';
  }
  root.setAttribute('data-theme', theme);
})();
