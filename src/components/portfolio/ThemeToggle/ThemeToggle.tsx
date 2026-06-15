"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-10 h-10"></div>;

  const isDark = theme === "dark";

  return (
    <button
      className="w-10 h-10 rounded-full hover:bg-surface-variant text-on-surface transition-colors flex items-center justify-center"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle Theme"
    >
      <span className="material-symbols-outlined text-[20px]">
        {isDark ? "dark_mode" : "light_mode"}
      </span>
    </button>
  );
}
