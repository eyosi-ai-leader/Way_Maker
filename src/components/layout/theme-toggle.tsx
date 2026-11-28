"use client";

import { useTheme } from "next-themes";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      className="icon-btn theme-toggle"
      aria-label="Switch color theme"
      title="Switch light / dark blue"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {/* icon (☾ / ☀) is switched by CSS, so there is no hydration flicker */}
      <span className="theme-icon" aria-hidden="true" />
    </button>
  );
}