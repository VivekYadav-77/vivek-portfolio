"use client";

import { useState, useRef, useEffect } from "react";
import { useColorTheme, ColorTheme } from "./ColorThemeProvider";

const THEMES: { id: ColorTheme; label: string; color: string }[] = [
  { id: "indigo", label: "Indigo", color: "#818cf8" },
  { id: "mint", label: "Mint", color: "#00FFB8" },
  { id: "rose", label: "Rose", color: "#fb7185" },
  { id: "gold", label: "Gold", color: "#fbbf24" },
];

export default function ColorThemeToggle({ direction = "down" }: { direction?: "up" | "down" } = {}) {
  const { colorTheme, setColorTheme } = useColorTheme();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentColor = THEMES.find((t) => t.id === colorTheme)?.color || THEMES[0].color;

  // Close when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="p-2 border-2 border-[var(--color-admin-border)] bg-[var(--color-admin-surface)] shadow-[2px_2px_0px_0px_var(--color-admin-border)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none transition-all btn-hard-push flex items-center justify-center gap-2"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle Color Theme"
      >
        <span
          className="w-4 h-4 rounded-full border border-black/20 dark:border-white/20"
          style={{ backgroundColor: currentColor }}
        ></span>
        <span className="material-symbols-outlined text-[16px]">palette</span>
      </button>

      {isOpen && (
        <div className={`absolute right-0 ${direction === "up" ? "bottom-full mb-2" : "top-full mt-2"} p-2 bg-[var(--color-surface)] border-2 border-[var(--color-outline)] rounded-xl shadow-2xl flex flex-col gap-1 min-w-[120px] z-[100]`}>
          {THEMES.map((theme) => (
            <button
              key={theme.id}
              onClick={() => {
                setColorTheme(theme.id);
                setIsOpen(false);
              }}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-[var(--color-surface-container-high)] ${
                colorTheme === theme.id ? "bg-[var(--color-surface-container)]" : ""
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-full border border-black/20 dark:border-white/20"
                style={{ backgroundColor: theme.color }}
              ></span>
              <span className="text-[var(--color-on-surface)]">{theme.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
