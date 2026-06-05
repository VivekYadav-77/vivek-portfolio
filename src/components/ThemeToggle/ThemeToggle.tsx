"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  // Prevent hydration mismatch
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="w-6 h-6"></div>;

  const isDark = theme === "dark";

  return (
    <button
      className="hover:scale-110 transition-transform duration-300 text-indigo-400 flex items-center justify-center"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle Theme"
    >
      <span className="material-symbols-outlined">
        {isDark ? "dark_mode" : "light_mode"}
      </span>
    </button>
  );
}
