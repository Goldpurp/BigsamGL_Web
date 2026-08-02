(() => {
  const storageKey = 'bigsam_theme';
  let theme = 'dark';

  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === 'dark' || savedTheme === 'light') {
      theme = savedTheme;
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      theme = 'light';
    }
  } catch {
    // Storage can be blocked in private browsing. The dark default is still safe.
  }

  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
})();
