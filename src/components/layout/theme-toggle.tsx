"use client";

import { useEffect, useState } from "react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
  }, []);

  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("kalope-theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle theme"
      className="group relative h-9 w-16 border border-line bg-surface hover:border-ink transition-colors"
    >
      <span
        className="absolute top-1/2 h-6 w-6 -translate-y-1/2 bg-ink transition-[left] duration-300 ease-out"
        style={{ left: mounted && theme === "dark" ? "calc(100% - 28px)" : "4px" }}
      />
      <span className="font-mono absolute left-[8px] top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-widest text-ink-faint">
        L
      </span>
      <span className="font-mono absolute right-[8px] top-1/2 -translate-y-1/2 text-[10px] uppercase tracking-widest text-ink-faint">
        D
      </span>
    </button>
  );
}
