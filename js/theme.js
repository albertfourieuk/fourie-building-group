/**
 * Fourie Building Group — Light & Dark Mode Controller
 * Defaults to Light (white) mode as requested, and persists any user toggle
 * choice cleanly in localStorage.
 */

(function () {
  const STORAGE_KEY = "fbg-theme";
  const root = document.documentElement;

  function getSavedTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "light" || saved === "dark") return saved;
    } catch (_) {
      // Ignore storage access restrictions
    }
    return "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    const toggleBtn = document.getElementById("theme-toggle-btn");
    const labelEl = document.getElementById("theme-toggle-label");
    if (toggleBtn) {
      const isDark = theme === "dark";
      toggleBtn.setAttribute("aria-pressed", String(isDark));
      toggleBtn.setAttribute(
        "aria-label",
        isDark ? "Switch to light mode" : "Switch to dark mode"
      );
      if (labelEl) {
        labelEl.textContent = isDark ? "Light" : "Dark";
      }
    }
  }

  function toggleTheme() {
    const current = root.getAttribute("data-theme") === "dark" ? "dark" : "light";
    const next = current === "dark" ? "light" : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch (_) {
      // Ignore storage errors
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(getSavedTheme());
    const toggleBtn = document.getElementById("theme-toggle-btn");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", toggleTheme);
    }
  });
})();
