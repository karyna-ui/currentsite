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

let first = true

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
    if (first) {
      first = false
      return
    }
    switch (type) {
      case "dark":
      case "light":
        document.documentElement.setAttribute("data-theme", type);
        setTheme(type)
        localStorage.setItem("theme", type)
        break;

      case "system":
        const systemTheme = getSystemSetting()
        document.documentElement.setAttribute("data-theme", systemTheme);
        setTheme(systemTheme)
        localStorage.setItem("theme", systemTheme)
        break;
    }
  }, [type]);

  useEffect(() => {
    const storageTheme = getTheme()
    if (storageTheme) {
      setTheme(storageTheme as Theme)
      setType(storageTheme as Theme)
      document.documentElement.setAttribute("data-theme", storageTheme);
    }
  }, [])

  const setFavicon = (theme: Theme) => {
    const favicon: HTMLLinkElement = document.querySelector("link[rel='icon']") || document.createElement("link");
    favicon.rel = "icon";
    favicon.type = "image/x-icon";
    favicon.href = theme === "dark" ? "/favicon-dark.ico" : "/favicon-light.ico";
    document.head.appendChild(favicon);
  };

  useEffect(() => {
    setFavicon(theme)
  }, [theme])

  return (
    <ThemeContext.Provider value={{ theme, type, setTheme, setType }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
