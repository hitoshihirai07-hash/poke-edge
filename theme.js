(() => {
  const root = document.documentElement;
  const key = 'pokeedge_theme';

  function apply(value) {
    root.dataset.theme = value === 'dark' ? 'dark' : 'light';
    const button = document.getElementById('theme-btn');
    if (!button) return;
    const dark = root.dataset.theme === 'dark';
    button.textContent = dark ? '☀️' : '🌙';
    button.title = dark ? 'ライトモードに切り替え' : 'ダークモードに切り替え';
    button.setAttribute('aria-label', button.title);
  }

  try {
    apply(localStorage.getItem(key));
  } catch {
    apply('light');
  }

  window.toggleTheme = () => {
    apply(root.dataset.theme === 'light' ? 'dark' : 'light');
    try {
      localStorage.setItem(key, root.dataset.theme);
    } catch {
      // The current page still switches when storage is unavailable.
    }
  };

  document.addEventListener('DOMContentLoaded', () => apply(root.dataset.theme));
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(event.newValue);
  });
})();
