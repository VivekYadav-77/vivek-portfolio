"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type ColorTheme = "indigo" | "mint" | "rose" | "gold";

interface ColorThemeContextProps {
  colorTheme: ColorTheme;
  setColorTheme: (theme: ColorTheme) => void;
}

const ColorThemeContext = createContext<ColorThemeContextProps | undefined>(undefined);

export function ColorThemeProvider({ children }: { children: React.ReactNode }) {
  const [colorTheme, setColorThemeState] = useState<ColorTheme>("indigo");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Load from local storage on mount
    const savedTheme = localStorage.getItem("color-theme") as ColorTheme;
    if (savedTheme && ["indigo", "mint", "rose", "gold"].includes(savedTheme)) {
      setColorThemeState(savedTheme);
      document.documentElement.setAttribute("data-color-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-color-theme", "indigo");
    }
    setMounted(true);
  }, []);

  const setColorTheme = (theme: ColorTheme) => {
    setColorThemeState(theme);
    localStorage.setItem("color-theme", theme);
    document.documentElement.setAttribute("data-color-theme", theme);
  };

  // Prevent rendering children until mounted to avoid hydration mismatch
  // However, Next.js typically allows rendering to avoid layout shift. We just apply the attribute.
  // We can safely render children because CSS variables handle the styling.
  
  return (
    <ColorThemeContext.Provider value={{ colorTheme, setColorTheme }}>
      {children}
    </ColorThemeContext.Provider>
  );
}

export function useColorTheme() {
  const context = useContext(ColorThemeContext);
  if (context === undefined) {
    throw new Error("useColorTheme must be used within a ColorThemeProvider");
  }
  return context;
}
