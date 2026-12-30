/* Light and dark. It follows the device until the button is used, then remembers. */
(() => {
  const KEY = "site.theme";
  const device = matchMedia("(prefers-color-scheme: light)");
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const root = document.documentElement;
  const apply = (theme) => {
    root.dataset.theme = theme;
    const bar = document.querySelector('meta[name="theme-color"]');
    if (bar) bar.content = theme === "light" ? "#f6f2ea" : "#0f1113";
    const btn = document.querySelector(".theme-btn");
    if (btn) btn.setAttribute("aria-label", theme === "light" ? "Switch To Dark Mode" : "Switch To Light Mode");
  };
  const now = () => saved() || (device.matches ? "light" : "dark");
  apply(now());
  device.addEventListener("change", () => apply(now()));
  addEventListener("DOMContentLoaded", () => {
    apply(now());
    document.querySelector(".theme-btn").addEventListener("click", () => {
      const next = root.dataset.theme === "light" ? "dark" : "light";
      try { localStorage.setItem(KEY, next); } catch { /* private browsing: it just is not remembered */ }
      apply(next);
    });
  });
})();
