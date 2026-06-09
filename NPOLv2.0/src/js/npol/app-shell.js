(function attachAppShell(global) {
  const normalizePath = (value) =>
    value.replace(/index\.html$/, '').replace(/\.html$/, '').replace(/\/$/, '');

  const bindNavToggle = (root) => {
    const toggle = root.querySelector('[data-npol-nav-toggle]');
    const sideNav = root.querySelector('[data-npol-side-nav]');

    if (!toggle || !sideNav) {
      return;
    }

    toggle.addEventListener('click', () => {
      sideNav.classList.toggle('is-collapsed');
    });
  };

  const initAppShell = () => {
    if (typeof document === 'undefined') {
      return;
    }

    bindNavToggle(document);
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { normalizePath };
  }

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initAppShell);
    } else {
      initAppShell();
    }
  }

  global.npolAppShell = { initAppShell, normalizePath };
})(typeof window !== 'undefined' ? window : globalThis);
