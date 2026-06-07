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
      className="p-2 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] shadow-[2px_2px_0px_0px_var(--color-admin-border)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all btn-hard-push flex items-center justify-center"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle Theme"
    >
      <span className="material-symbols-outlined text-[20px]">
        {isDark ? "dark_mode" : "light_mode"}
      </span>
    </button>
  );
}
