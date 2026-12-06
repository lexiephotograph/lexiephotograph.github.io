// Initial theme is set synchronously in head.html to avoid a flash. Follow the
// system until the visitor chooses a different theme.
(() => {
  "use strict";

  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');
  const system = matchMedia("(prefers-color-scheme: dark)");
  const systemTheme = () => system.matches ? "dark" : "light";

  const sync = () => {
    const theme = root.dataset.themePreference || systemTheme();
    const dark = theme === "dark";
    const next = dark ? "light" : "dark";
    const label = next === systemTheme() ? "恢复跟随系统主题" : dark ? "切换到浅色主题" : "切换到深色主题";
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(!dark));
      btn.setAttribute("aria-label", label);
    });
    if (meta) meta.content = dark ? "#191d1a" : "#eceff4";
  };

  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-theme-toggle]")) return;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    if (next === systemTheme()) {
      delete root.dataset.themePreference;
    } else {
      root.dataset.themePreference = next;
    }
    try {
      if (root.dataset.themePreference) localStorage.setItem("theme", next);
      else localStorage.removeItem("theme");
    } catch {}
    sync();
  });

  system.addEventListener("change", sync);
  sync();
})();
