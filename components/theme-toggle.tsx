"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const cls =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-lg border border-border-strong bg-surface text-fg";

const svg = {
  "aria-hidden": true,
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // Theme is unknown on the server: render a same-size placeholder to avoid a hydration mismatch.
  if (!mounted) return <button type="button" className={cls} aria-label="Toggle theme" />;

  const dark = resolvedTheme === "dark";
  return (
    <button
      type="button"
      className={cls}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => setTheme(dark ? "light" : "dark")}
    >
      {dark ? (
        <svg {...svg}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      ) : (
        <svg {...svg}>
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}
