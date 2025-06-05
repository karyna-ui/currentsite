// ThemeProvider.tsx
"use client";
import { createContext, SetStateAction, useContext, useEffect, useState, Dispatch } from "react";

type Theme = "light" | "dark" | "system"

export const ThemeContext = createContext<{
  theme: Theme;
  setTheme: Dispatch<SetStateAction<Theme>>;
  type: Theme;
  setType: Dispatch<SetStateAction<Theme>>;
}>({
  theme: "dark",
  setTheme: () => {},
  type: "system",
  setType: () => {}
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("dark");
  const [type, setType] = useState<Theme>("system")

  const getSystemSetting = () => {
    const darkModePreferred = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return darkModePreferred ? "dark" : "light"
  }

  const getTheme = () => {
    return localStorage.getItem("theme") || null
  }

  useEffect(() => {
    switch (type) {
      case "dark":
      case "light":
        document.documentElement.setAttribute("data-theme", type);
        setTheme(type)
        break;

      case "system":
        const systemTheme = getSystemSetting()
        document.documentElement.setAttribute("data-theme", systemTheme);
        setTheme(systemTheme)
        break;
    }

    localStorage.setItem('theme', theme)

  }, [type]);

  useEffect(() => {
    const storageTheme = getTheme()
    if (storageTheme) {
      document.documentElement.setAttribute("data-theme", storageTheme);
    }
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, type, setTheme, setType }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
